'use client'
/** Goes to the enquiry form with the property type already chosen. */
export const EnquireLink = ({ type, children }: { type: string; children: React.ReactNode }) => (
  <a href="#enquire" className="pill label hover:bg-ink hover:text-ivory" onClick={() => dispatchEvent(new CustomEvent('enquire', { detail: type }))}>
    {children}
  </a>
)
