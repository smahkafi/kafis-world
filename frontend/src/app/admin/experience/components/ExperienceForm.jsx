
import CompanyInformation from "./CompanyInformation";
import EmploymentPeriod from "./EmploymentPeriod";
import CompanyLogoUpload from "./CompanyLogoUpload";
import ExperienceDetails from "./ExperienceDetails";
import ExperiencePublishing from "./ExperiencePublishing";

export default function ExperienceForm({
  formData,
  onChange,
  preview,
  uploading,
  onLogoUpload,
  isCreating,
  onCancel,
  onSubmit,
  errorMessage,
  title = "Add New Experience",
  submitLabel = "Save Experience",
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
              Manage your professional experience.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Back to Experience
          </button>
        </div>

        {errorMessage && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6">
          <CompanyInformation
            formData={formData}
            onChange={onChange}
          />

          <EmploymentPeriod
            formData={formData}
            onChange={onChange}
          />

          <CompanyLogoUpload
            preview={preview}
            uploading={uploading}
            onUpload={onLogoUpload}
          />

          <ExperienceDetails
            formData={formData}
            onChange={onChange}
          />

          <ExperiencePublishing
            formData={formData}
            onChange={onChange}
            uploading={uploading}
            isCreating={isCreating}
            onCancel={onCancel}
            submitLabel={submitLabel}
          />
        </form>
      </div>
    </div>
  );
}
