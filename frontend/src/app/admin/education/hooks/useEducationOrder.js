
"use client";

import { useCallback } from "react";
import { updateEducationOrder } from "@/services/educationService";

export default function useEducationOrder({
  educations,
  setEducations,
  isUpdatingAction,
  setIsUpdatingAction,
  setErrorMessage,
  loadEducations,
}) {
  const handleOrderChange = useCallback(
    async (education, value) => {
      if (isUpdatingAction) return;

      setIsUpdatingAction(true);
      setErrorMessage("");

      const total = educations.length;
      const newOrder = Math.min(
        Math.max(Number(value) || 1, 1),
        total
      );

      const reordered = [...educations];

      const currentIndex = reordered.findIndex(
        (item) => item._id === education._id
      );

      if (currentIndex === -1) {
        setIsUpdatingAction(false);
        return;
      }

      const [selected] = reordered.splice(currentIndex, 1);
      reordered.splice(newOrder - 1, 0, selected);

      setEducations(
        reordered.map((item, index) => ({
          ...item,
          order: index + 1,
        }))
      );

      try {
        const res = await updateEducationOrder(
          education._id,
          newOrder
        );

        if (!res.success) {
          setErrorMessage(res.message || "Order update failed.");
        }
      } catch (error) {
        setErrorMessage("Order update failed. Please try again.");
      } finally {
        await loadEducations();
        setIsUpdatingAction(false);
      }
    },
    [
      educations,
      isUpdatingAction,
      setEducations,
      setIsUpdatingAction,
      setErrorMessage,
      loadEducations,
    ]
  );

  return handleOrderChange;
}
