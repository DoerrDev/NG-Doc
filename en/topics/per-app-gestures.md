---
description: "Go back in the browser and undo in an editor using the same stroke. Keep both rules local to avoid surprises elsewhere."
---

# Give one mouse gesture different jobs in different apps

Go back in the browser and undo in an editor using the same stroke. Keep both rules local to avoid surprises elsewhere.

## Set it up and test it

1. Open both apps. Add an app profile, pick the browser window and enable NextGestures gestures for it.
2. On Windows, bind a left stroke to Alt+Left in the browser profile. Create an editor profile and map the same stroke to Ctrl+Z.
3. Type a line in a scratch document to test Undo. Switch to a tab with browsing history to test Back.

<FeatureVideo id="profiles-apps" />

## What about unassigned gestures?

Unmatched strokes fall back to Global. For an app with its own gestures, switch to pass-through instead of leaving its profile empty.

![Profile dialog](/images/ui/profile-dialog.png){.shot .mid}

---

[Full guide](../guide/profiles/apps) · [Pass-through](../guide/profiles/passthrough) · [Download and install](../guide/) · [Use cases](./)

[Switching from WGestures: rebuild three familiar gestures →](./wgestures-alternative)
