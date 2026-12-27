import f from'fs';process.stdout.write((f.readFileSync(0)+'').replace(/[^\n]+/g,s=>[...s].reverse().join``))
