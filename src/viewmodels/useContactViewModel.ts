import { useState } from "react";
import { ContactFormInput, ContactModel } from "../models/ContactModel";

export type FormStatus = "idle" | "submitting" | "success" | "error";

export interface FormErrors {
  name?: string;
  email?: string;
  intent?: string;
}

export const useContactViewModel = () => {
  const [formData, setFormData] = useState<ContactFormInput>({
    intent: "",
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.intent) {
      newErrors.intent = "Please select your intent.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    // Clear validation error when field is updated
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setStatus("submitting");
    setErrorMessage(null);
    setSuccessMessage(null);

    const result = await ContactModel.submitForm(formData);

    if (result.success) {
      setStatus("success");
      setSuccessMessage(result.message);
      setFormData({
        intent: "",
        name: "",
        email: "",
        message: "",
      });
    } else {
      setStatus("error");
      setErrorMessage(result.message);
    }
  };

  const resetForm = () => {
    setFormData({
      intent: "",
      name: "",
      email: "",
      message: "",
    });
    setErrors({});
    setStatus("idle");
    setSuccessMessage(null);
    setErrorMessage(null);
  };

  return {
    formData,
    errors,
    status,
    successMessage,
    errorMessage,
    handleInputChange,
    handleSubmit,
    resetForm,
  };
};
