
import CertificationInformation from "./CertificationInformation";
import CertificationPeriod from "./CertificationPeriod";
import CertificateUpload from "./CertificateUpload";
import CertificationDetails from "./CertificationDetails";
import CertificationPublishing from "./CertificationPublishing";

export default function CertificationForm({
  formData,
  onChange,
  preview,
  uploading,
  onCertificateUpload,
  isCreating,
  onCancel,
  onSubmit,
  errorMessage,
  title = "Add New Certification",
}) {
  return (
    <div className="min-h-screen bg-[#0B1120] p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              {title}
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Manage your certifications, courses and professional learning.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Back to Certifications
          </button>
        </div>

        {errorMessage && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6">
          <CertificationInformation
            formData={formData}
            onChange={onChange}
          />

          <CertificationPeriod
            formData={formData}
            onChange={onChange}
          />

          <CertificateUpload
            preview={preview}
            uploading={uploading}
            onUpload={onCertificateUpload}
          />

          <CertificationDetails
            formData={formData}
            onChange={onChange}
          />

          <CertificationPublishing
            formData={formData}
            onChange={onChange}
            uploading={uploading}
            isCreating={isCreating}
            onCancel={onCancel}
          />
        </form>
      </div>
    </div>
  );
}
