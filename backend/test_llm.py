from app.services.groq_service import extract_interaction

notes = """
Today I visited Dr Ravi Kumar at Apollo Hospital.

We discussed CardioX.

Doctor showed positive interest.

Requested 10 sample packs.

Shared brochure.

Follow-up next Tuesday.
"""

print(
    extract_interaction(notes)
)