
"use client";

import { useCallback } from "react";
import { updateCertificationOrder } from "@/services/certificationService";

export default function useCertificationOrder({
  certifications,
  setCertifications,
  isUpdatingAction,
  setIsUpdatingAction,
  setErrorMessage,
  loadCertifications,
}) {
  const handleOrderChange = useCallback(
    async (certification, value) => {
      if (isUpdatingAction) return;

      setIsUpdatingAction(true);
      setErrorMessage("");

      const total = certifications.length;
      const newOrder = Math.min(
        Math.max(Number(value) || 1, 1),
        total
      );

      const reordered = [...certifications];

      const currentIndex = reordered.findIndex(
        (item) => item._id === certification._id
      );

      if (currentIndex === -1) {
        setIsUpdatingAction(false);
        return;
      }

      const [selected] = reordered.splice(currentIndex, 1);
      reordered.splice(newOrder - 1, 0, selected);

      setCertifications(
        reordered.map((item, index) => ({
          ...item,
          order: index + 1,
        }))
      );

      try {
        const res = await updateCertificationOrder(
          certification._id,
          newOrder
        );

        if (!res.success) {
          setErrorMessage(res.message || "Order update failed.");
        }
      } catch (error) {
        setErrorMessage("Order update failed. Please try again.");
      } finally {
        await loadCertifications();
        setIsUpdatingAction(false);
      }
    },
    [
      certifications,
      isUpdatingAction,
      setCertifications,
      setIsUpdatingAction,
      setErrorMessage,
      loadCertifications,
    ]
  );

  return handleOrderChange;
}
