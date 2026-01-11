import emailjs from "@emailjs/browser";

/**
 * sendCustomOrderEmail - Sends custom bouquet form using EmailJS
 * @param {HTMLFormElement} formRef - the form element
 */
export const sendCustomOrderEmail = async (formRef) => {
  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    return true;
  } catch (error) {
    console.error("EmailJS error:", error);
    throw error; // throw so .catch() in your component works
  }
};
