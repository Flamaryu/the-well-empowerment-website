export interface ContactFormInput {
  intent: string;
  name: string;
  email: string;
  message?: string;
}

export interface ContactFormResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

/**
 * Model representing the Contact submission business logic.
 * Under MVVM, the Model represents the data structures and services/operations.
 */
export class ContactModel {
  /**
   * Submits the contact form to the Next.js API route.
   * @param data The form inputs containing intent, name, email, and message.
   * @returns A promise resolving to the API response.
   */
  static async submitForm(data: ContactFormInput): Promise<ContactFormResponse> {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error("Error in ContactModel.submitForm:", error);
      return {
        success: false,
        message: error.message || "Failed to submit form. Please check your connection and try again.",
        error: error.toString(),
      };
    }
  }
}
