# Repro for issue 10416

## Status - fixed

This issue may have been fixed on 15.18.0. The generated `ts_functions/src/generated/dataconnect/index.d.ts` now has a declation for `InvitationStatus`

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

```
src/index.ts:3:37 - error TS2339: Property 'InvitationStatus' does not exist on type 'typeof import("/PATH/10416/ts_functions/src/generated/dataconnect/index")'.

3 console.log(Object.keys(dataconnect.InvitationStatus));
                                      ~~~~~~~~~~~~~~~~


Found 1 error in src/index.ts:3
```

## Notes

### Admin Only

Without the dart config:

```yaml
connectorId: default
generate:
  # dartSdk:
  #   outputDir: ../../test_app/lib/generated/dataconnect
  #   package: openci_dataconnect
  adminNodeSdk:
    outputDir: ../../ts_functions/src/generated/dataconnect
    package: "@example/dataconnect-admin"
    packageJsonDir: ../../ts_functions
```

The generated SDK correctly has the declaration for `InvitationStatus`

<img src="./images/correct.png">

### Admin + Dart

With the dart config

```yaml
connectorId: default
generate:
  dartSdk:
    outputDir: ../../test_app/lib/generated/dataconnect
    package: openci_dataconnect
  adminNodeSdk:
    outputDir: ../../ts_functions/src/generated/dataconnect
    package: "@example/dataconnect-admin"
    packageJsonDir: ../../ts_functions
```

The generated SDK does not have the declaration for `InvitationStatus`

<img src="./images/error.png">
