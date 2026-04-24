# Repro for issue 10416

## Versions

firebase-tools: v15.15.0 <br>
node: v22.22.2 <br>

## Steps to reproduce

1. Install dependencies
   - Run `cd ts_functions`
   - Run `npm i`
   - Run `cd ../`
2. Run `firebase dataconnect:sdk:generate`
3. Run `cd ts_functions`
4. Run `npm run build`
5. Run `node .`

```
$ node .
[ 'PENDING', 'ACCEPTED', 'EXPIRED' ]
```
