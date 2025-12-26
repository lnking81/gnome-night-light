# Night Light Presets

A GNOME Shell extension for quick switching between Night Light temperature presets.

![GNOME Shell](https://img.shields.io/badge/GNOME-45%20%7C%2046-blue)
![License](https://img.shields.io/badge/license-GPL--3.0-green)

## Features

- 🌙 One-click preset switching from the top panel
- 💻 **Coding** (4000K) — balanced for screen work
- 🎬 **Chill** (3000K) — warm and relaxing
- 😴 **Sleep** (2200K) — maximum warmth for bedtime
- ☀️ **Off** — disable Night Light

## Installation

### Manual Installation

```bash
# Clone the repository
git clone https://github.com/lnking81/gnome-night-light.git

# Navigate to the directory
cd gnome-night-light

# Compile the GSettings schema
glib-compile-schemas schemas/

# Create symlink to GNOME extensions directory
ln -s $(pwd) ~/.local/share/gnome-shell/extensions/gnome-night-light@lnking81

# Restart GNOME Shell (X11: Alt+F2, type 'r', Enter | Wayland: log out/in)

# Enable the extension
gnome-extensions enable gnome-night-light@lnking81
```

## Usage

Click the 🌙 button in the top panel to open the preset menu and select your desired temperature preset.

## Roadmap

- [ ] Preferences GUI for customizing temperature values
- [ ] Keyboard shortcuts
- [ ] Auto-switch based on time of day

## License

GPL-3.0
