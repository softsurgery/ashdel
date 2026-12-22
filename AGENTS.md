# Repository Guidelines

## React Hooks Convention
- Always call React hooks through the `React` namespace (e.g., `React.useState`, `React.useEffect`, `React.useRef`, `React.useCallback`, `React.useMemo`).
- Do **not** destructure hooks in imports (`import React from 'react'`, never `import React, { useState, useEffect } from 'react'`).
- Whenever substituting existing hook calls to use `React.*`, remove the unused named hook imports from `'react'`.
