# Task 2: Inline Styles, Basic Interaction, and Server-Side Validation

**Objective:** Expand inline styles and introduce server-side validation for form submissions.

## What's implemented
- Extended form with more fields (phone, subject dropdown) and interactions — `views/index.ejs`
- Inline `<script>` for client-side form validation
- Server-side validation mirroring the client-side rules — `server.js` (`validateSubmission`)
- Validated data stored in temporary server-side (in-memory) storage — `submissions` array in `server.js`
- `GET /submissions` lists everything stored so far — `views/submissions.ejs`

## Run it
```
npm install
npm start
```
Then open http://localhost:3000
