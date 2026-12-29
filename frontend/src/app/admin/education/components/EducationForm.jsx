
import EducationInformation from "./EducationInformation";
import EducationPeriod from "./EducationPeriod";
import InstitutionLogoUpload from "./InstitutionLogoUpload";
import EducationDetails from "./EducationDetails";
import AcademicProjects from "./AcademicProjects";
import EducationPublishing from "./EducationPublishing";

export default function EducationForm({
  formData,
  onChange,
  preview,
  uploading,
  onLogoUpload,
  onProjectsChange,
  isCreating,
  onCancel,
  onSubmit,
  errorMessage,
  title = "Add New Education",
  submitLabel = "Save Education",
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
              Manage your academic background and education details.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Back to Education
          </button>
        </div>

        {errorMessage && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6">
          <EducationInformation
            formData={formData}
            onChange={onChange}
          />

          <EducationPeriod
            formData={formData}
            onChange={onChange}
          />

          <InstitutionLogoUpload
            preview={preview}
            uploading={uploading}
            onUpload={onLogoUpload}
          />

          <EducationDetails
            formData={formData}
            onChange={onChange}
          />

          <AcademicProjects
            projects={formData.projects}
            onChange={onProjectsChange}
          />

          <EducationPublishing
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
