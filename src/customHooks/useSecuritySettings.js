import { useState } from "react";
import { useChangePasswordMutation } from "../redux/features/users/usersApi";
import toast from "react-hot-toast";

export function useSecuritySettings(userId) {
  const [values, setValues] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const update = async () => {
    if (values.new !== values.confirm) {
      toast.error("Passwords do not match");
      return;
    }

    await changePassword({
      userId,
      oldPassword: values.current,
      newPassword: values.new,
    }).unwrap();

    toast.success("Password updated");
    setValues({ current: "", new: "", confirm: "" });
  };

  return { values, setValues, update, isLoading };
}
