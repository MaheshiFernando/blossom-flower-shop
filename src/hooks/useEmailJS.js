import emailjs from "@emailjs/browser";
import { useState } from "react";

export const useEmailJS = () => {
  const [loading, setLoading] = useState(false);

  const sendEmail = async (formRef) => {
    setLoading(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setLoading(false);
      return true;
    } catch (error) {
      console.error(error);
      setLoading(false);
      return false;
    }
  };

  return { loading, sendEmail };
};
