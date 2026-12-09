```
RG=rg-cpsy300-project-group4
APP=fn-recipes-group4-2026
CA=ca-recipes-group4
LANGRES=lang-recipes-group4-2026
# 1 · AI Language: note its region, delete it, then purge it
#     (a deleted Language resource stays "soft-deleted" for 48 hours unless purged)
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC
# 2 · Bonus only: Key Vault - delete, then purge (remove the # to run these)
# az keyvault delete -n kv-<team>-<4 digits>
# az keyvault purge -n kv-<team>-<4 digits>
# az keyvault list-deleted -o table
# 3 · Everything else: the whole project resource group (5 to 15 minutes)
az group delete -n $RG --yes
# 4 · The proof (screenshot 9)
az group list -o table
az cognitiveservices account list-deleted -o table
```
- `LANG_LOC=$(az cognitiveservices account show ...)` reads the Language resource's region, which the purge command needs.
- `az cognitiveservices account delete` deletes the AI Language resource, which then stays soft-deleted for 48 hours.
- `az cognitiveservices account purge` removes the soft-deleted Language resource for good, so its name is released.
- The three `az keyvault` lines are for the bonus only: delete the vault, purge it, and list any soft-deleted vaults. They stay commented out because we did not do the bonus.
- `az group delete -n $RG --yes` deletes the whole project resource group: the registry, container app, Function App, Cosmos DB, both storage accounts, Service Bus and the Application Insights resource.
- `az group list -o table` shows the group list, which must no longer include `rg-cpsy300-project-group4`.
- `az cognitiveservices account list-deleted -o table` shows soft-deleted Language resources, which must be empty.
