
export default function SettingsModals({
  showConfirmModal,
  setShowConfirmModal,
  showSuccessModal,
  setShowSuccessModal,
  errorMessage,
  setErrorMessage,
  handleSave,
}) {
  return (
    <>
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl shadow-blue-950/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/15 text-3xl">
              ⚙️
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Save Changes?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              তুমি কি নিশ্চিত settings update করতে চাও?
            </p>

            <div className="mt-7 flex justify-center gap-4">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="rounded-2xl border border-white/10 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/15"
              >
                No
              </button>

              <button
                onClick={handleSave}
                className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Yes, Save
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl shadow-blue-950/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-3xl">
              ✅
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Settings Updated
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              তোমার website settings successfully save হয়েছে।
            </p>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="mt-7 rounded-2xl bg-blue-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Okay
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl shadow-red-950/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/15 text-3xl">
              ⚠️
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Something Went Wrong
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              {errorMessage}
            </p>

            <button
              onClick={() => setErrorMessage("")}
              className="mt-7 rounded-2xl bg-blue-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </>
  );
}
