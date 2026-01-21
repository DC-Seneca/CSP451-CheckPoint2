# Merge Conflict Resolution Report

## What caused the conflict
The merge conflict occurred because the same section of the README.md
file was modified differently in two separate feature branches.
The feature/user-authentication branch updated the application
description to focus on login validation, while the feature/api-endpoints
branch modified the same lines to describe REST API functionality.
When both branches were merged into the main branch, Git was unable
to automatically determine which version should be kept.

## How the conflict was resolved
The conflict was resolved manually by reviewing both versions of the
application description and combining their intent into a single,
clear explanation. Instead of choosing one change over the other,
both features were represented to ensure no information was lost.
All conflict markers were removed, and the final version was tested
to confirm the application continued to run correctly.

## How this conflict could be prevented in a real team
In a real development team, this type of conflict could be reduced
by improving communication and coordination between team members.
Developers should avoid making overlapping changes to shared files
such as README.md without informing others. Regularly pulling from
the main branch and using smaller, focused commits can also reduce
the likelihood of conflicts. Code reviews and clear ownership of
documentation sections can further help prevent similar issues.

