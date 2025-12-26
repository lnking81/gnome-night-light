# Night Light Control - GNOME Shell Extension

## Communication rules

- Always answer in the user's language.
- Always use English for code, file names, code comments, and documentation.

## Research rules

- Always use web search (Google, etc.) to provide accurate and up-to-date information.
- Always check official websites and documentation for current versions of packages, software, extensions, and APIs.
- For GNOME Shell extensions, refer to:
  - [GNOME Shell Extensions documentation](https://gjs.guide/extensions/)
  - [GJS API documentation](https://gjs-docs.gnome.org/)
  - [GNOME GitLab](https://gitlab.gnome.org/) for source code examples

## Overview

A GNOME Shell extension that adds a panel button for quickly switching between Night Light temperature presets (Coding, Chill, Sleep, Off).

## Architecture

- **extension.js**: Main extension logic using GNOME Shell 45+ ES module syntax
- **prefs.js**: Preferences GUI (GTK4/Adw) for customizing temperature presets _(planned)_
- **metadata.json**: Extension manifest defining UUID, supported shell versions, and GSettings schema
- **schemas/**: GSettings schema for storing user preferences

The extension creates a `St.Button` in the top panel's right box with a `PopupMenu` for preset selection. It manipulates the system Night Light via GSettings at `org.gnome.settings-daemon.plugins.color`.

### GSettings Schemas

- **System schema** (`org.gnome.settings-daemon.plugins.color`): Controls actual Night Light state
- **Extension schema** (`org.gnome.shell.extensions.nightlight-control`): Stores user's temperature preferences for each preset

## Key Patterns

### GNOME Shell Extension Structure (ES Modules)

```javascript
import { Extension } from "resource:///org/gnome/shell/extensions/extension.js";
export default class MyExtension extends Extension {
  enable() {
    /* setup */
  }
  disable() {
    /* cleanup - MUST destroy all created actors */
  }
}
```

### GSettings Integration

- Uses `Gio.Settings` with schema `org.gnome.settings-daemon.plugins.color`
- Key settings: `night-light-enabled` (boolean), `night-light-temperature` (uint, in Kelvin)

### UI Components

- `St.Button` with `style_class: 'panel-button'` for panel integration
- `PopupMenu.PopupMenu` attached to button for dropdown menu
- Menu items via `PopupMenu.PopupMenuItem`

## Development Workflow

```bash
# Compile GSettings schema (required after schema changes)
glib-compile-schemas schemas/

# Install extension (symlink to GNOME extensions directory)
ln -s $(pwd) ~/.local/share/gnome-shell/extensions/nightlight-control@yourname

# Reload GNOME Shell (X11 only: Alt+F2, type 'r', press Enter)
# On Wayland: log out and log back in

# Enable extension
gnome-extensions enable nightlight-control@yourname

# Open preferences dialog (once prefs.js is implemented)
gnome-extensions prefs nightlight-control@yourname

# View logs for debugging
journalctl -f -o cat /usr/bin/gnome-shell
```

## Conventions

- Temperature presets use emoji prefixes for visual identification
- `null` temperature value indicates "Off" (disables night-light-enabled)
- All UI actors created in `enable()` must be destroyed in `disable()` to prevent memory leaks
- Panel button inserted at index 0 (leftmost position in right box)

## Shell Version Compatibility

Currently targets GNOME Shell 45 and 46. When adding new shell versions, update the `shell-version` array in [metadata.json](../metadata.json).
