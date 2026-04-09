import { useState } from 'react';
import { useToast } from '../context/ToastContext';

/**
 * Custom hook to handle form state and submission
 * @param {Object} initialState
 * @param {Object} validationRules
 * @param {Function} onSubmitCallback
 * @returns
 */
export const useForm = (initialState, validationRules = {}, onSubmitCallback) => {
  const [formData, setFormData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);

  const { addToast } = useToast();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validate = () => {
    // Simple mock validation logic based on rules can go here
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Allow custom submission logic via callback, else default generic simulated success
      if (onSubmitCallback) {
        await onSubmitCallback(formData);
      }

      setIsSuccess(true);
      addToast('Form submitted successfully!', 'success');
      setFormData(initialState); // Reset form

    } catch (err) {
      setError(err.message || 'An error occurred during submission. Please try again.');
      addToast(err.message || 'Submission failed.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    handleChange,
    handleSubmit,
    isSubmitting,
    isSuccess,
    error,
    setFormData // Expose in case manual overrides are needed
  };
};
