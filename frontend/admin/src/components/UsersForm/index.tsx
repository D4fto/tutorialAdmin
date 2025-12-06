import styles from "./UsersForm.module.css";
import { useCreateUser, useUpdateUser } from "../../hooks/useUsers";
import { useUsersContext } from "../../contexts/UsersContext";
import { useEffect } from "react";

export function UsersForm() {
	const createUserMutation = useCreateUser();
	const updateUserMutation = useUpdateUser();
	const { formState, setFormState, selectedUser } = useUsersContext();

	useEffect(() => {
    const nameInput = document.getElementById("name") as HTMLInputElement;
    const ageInput = document.getElementById("age") as HTMLInputElement;
    const imageInput = document.getElementById("userImage") as HTMLInputElement;
    if (!nameInput || !ageInput) return;

    if (formState === "edit" && selectedUser) {
      nameInput.value = selectedUser.name;
      ageInput.value = selectedUser.age !== null ? selectedUser.age.toString() : "";
    } if (formState === "toClear") {
      nameInput.value = "";
      ageInput.value = "";
      imageInput.value = "";
      setFormState("create");
    }
  }, [formState, selectedUser, setFormState]);

	function handleSubmit(event: React.FormEvent) {
		event.preventDefault();
		const formData = new FormData(event.target as HTMLFormElement);
		const name = formData.get("name") as string;
		const image = formData.get("userImage") as File;
		const age = Number(formData.get("age"));

		if (formState === "edit" && selectedUser) {
      updateUserMutation.mutate({ id: selectedUser.id, data: {name, image, age} }, {
        onSuccess: () => {
          setFormState("toClear");
        }
      });
      return;
    }
		createUserMutation.mutate({ name, image, age });
		setFormState("toClear");
	}

	return (
		<form onSubmit={handleSubmit}>
			<h2>Create / Edit User</h2>
			<div className={styles.formGroup}>
				<label htmlFor="name">User Name:</label>
				<input type="text" id="name" name="name" />
			</div>
			<div className={styles.formGroup}>
				<label htmlFor="age">User age:</label>
				<input type="age" id="age" name="age" />
			</div>
			<div className={styles.formGroup}>
				<label htmlFor="age">User img:</label>
				<input type="file" name="userImage" id="userImage" accept="image/png, image/jpeg, image/webp"/>
			</div>
			{
				(formState === "edit" && selectedUser) && (
					<div className={styles.formGroup}>
						<img src={selectedUser.image} alt="Last Image" className={styles.lastImage}/>
					</div>
				)
			}
			<button
				type="submit"
				disabled={createUserMutation.isPending || updateUserMutation.isPending}
			>
				{createUserMutation.isPending || updateUserMutation.isPending
					? "Submitting..."
					: formState.toUpperCase()}
			</button>
      {(formState === "edit" && !(createUserMutation.isPending || updateUserMutation.isPending)) && (
        <button
          type="button"
          onClick={() => setFormState("toClear")}
        >
          Cancel
        </button>
      )}
		</form>
	);
}
