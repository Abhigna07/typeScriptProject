# TypeScript commands

Run these commands in a terminal from the folder containing your TypeScript file. Replace `example.ts` with your file name.

## Compile and run

With TypeScript installed (`npm install -g typescript`), compile the file to JavaScript:

```powershell
tsc .\example.ts
```

This creates `example.js`. Run it with Node.js:

```powershell
node .\example.js
```

## Run without creating a JavaScript file

With Node.js and npm installed, use `tsx`:

```powershell
npx tsx .\example.ts
```

`npx` may prompt to download `tsx` if it is not already available. `tsx` transforms TypeScript in memory; it does not type-check the file. To check types separately without generating JavaScript, run:

```powershell
tsc --noEmit .\example.ts
```