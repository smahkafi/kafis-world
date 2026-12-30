
export default function BlogSectionsEditor({
  sections,
  onAddSection,
  onRemoveSection,
  onSectionChange,
  onAddListItem,
  onRemoveListItem,
  onListItemChange,
}) {
  return (
    <div className="md:col-span-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <label className="block text-sm font-medium text-slate-300">
          Blog Sections
        </label>

        <button
          type="button"
          onClick={onAddSection}
          className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          + Add Section
        </button>
      </div>

      <div className="space-y-5">
        {sections.map((section, sectionIndex) => (
          <div
            key={sectionIndex}
            className="rounded-xl border border-white/10 bg-slate-950 p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-white">
                Section {sectionIndex + 1}
              </h3>

              {sections.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveSection(sectionIndex)}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Remove Section
                </button>
              )}
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Section title"
                value={section.title}
                onChange={(e) =>
                  onSectionChange(
                    sectionIndex,
                    "title",
                    e.target.value
                  )
                }
                className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
              />

              <textarea
                placeholder="Section paragraph"
                value={section.paragraph}
                onChange={(e) =>
                  onSectionChange(
                    sectionIndex,
                    "paragraph",
                    e.target.value
                  )
                }
                rows={4}
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
              />

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm text-slate-300">List Items</p>

                  <button
                    type="button"
                    onClick={() => onAddListItem(sectionIndex)}
                    className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs text-white hover:bg-slate-600"
                  >
                    + Add Item
                  </button>
                </div>

                <div className="space-y-2">
                  {section.listItems.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="grid gap-2 sm:grid-cols-[1fr_auto]"
                    >
                      <input
                        type="text"
                        placeholder={`List item ${itemIndex + 1}`}
                        value={item}
                        onChange={(e) =>
                          onListItemChange(
                            sectionIndex,
                            itemIndex,
                            e.target.value
                          )
                        }
                        className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                      />

                      {section.listItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            onRemoveListItem(sectionIndex, itemIndex)
                          }
                          className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
