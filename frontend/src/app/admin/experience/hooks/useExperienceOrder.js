
"use client";

import { useCallback } from "react";
import { updateExperienceOrder } from "@/services/experienceService";

export default function useExperienceOrder({
  experiences,
  setExperiences,
  isUpdatingAction,
  setIsUpdatingAction,
  setErrorMessage,
  loadExperiences,
}) {
  const handleOrderChange = useCallback(
    async (experience, value) => {
      if (isUpdatingAction) return;

      setIsUpdatingAction(true);
      setErrorMessage("");

      const total = experiences.length;
      const newOrder = Math.min(
        Math.max(Number(value) || 1, 1),
        total
      );

      // Update the visible list immediately.
      const reordered = [...experiences];

      const currentIndex = reordered.findIndex(
        (item) => item._id === experience._id
      );

      if (currentIndex === -1) {
        setIsUpdatingAction(false);
        return;
      }

      const [selected] = reordered.splice(currentIndex, 1);
      reordered.splice(newOrder - 1, 0, selected);

      setExperiences(
        reordered.map((item, index) => ({
          ...item,
          order: index + 1,
        }))
      );

      try {
        const res = await updateExperienceOrder(
          experience._id,
          newOrder
        );

        if (!res.success) {
          setErrorMessage(
            res.message || "Order update failed."
          );
        }
      } catch (error) {
        setErrorMessage("Order update failed. Please try again.");
      } finally {
        await loadExperiences();
        setIsUpdatingAction(false);
      }
    },
    [
      experiences,
      isUpdatingAction,
      setExperiences,
      setIsUpdatingAction,
      setErrorMessage,
      loadExperiences,
    ]
  );

  return handleOrderChange;
}
