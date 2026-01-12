import { useState } from "react";
import { useUpdateNameMutation } from "../redux/features/users/usersApi";
import { updateUser } from "../redux/features/auth/authSlice";
import { useAppDispatch } from "../redux/hooks";
import toast from "react-hot-toast";

export function useProfileSettings(user) {
  const dispatch = useAppDispatch();
  const [fullName, setFullName] = useState(user?.name || "");
  const [updateProfile, { isLoading }] = useUpdateNameMutation();

  const save = async () => {
    try {
      await updateProfile({
        userId: user.userId,
        name: fullName,
      }).unwrap();

      dispatch(updateUser({ name: fullName }));
      toast.success("Name updated");
    } catch (e) {
      toast.error(e?.data?.message || "Update failed");
    }
  };

  return { fullName, setFullName, save, isLoading };
}
