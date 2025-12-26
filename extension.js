import St from 'gi://St';
import Gio from 'gi://Gio';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';

export default class NightLightControl extends Extension {
    enable() {
        this.settings = new Gio.Settings({
            schema: 'org.gnome.settings-daemon.plugins.color'
        });

        this.button = new St.Button({
            style_class: 'panel-button',
            label: '🌙',
        });

        this.menu = new PopupMenu.PopupMenu(this.button, 0.5, St.Side.TOP);
        Main.uiGroup.add_actor(this.menu.actor);
        this.menu.actor.hide();

        this._addItem("💻 Coding (4000K)", 4000);
        this._addItem("🎬 Chill (3000K)", 3000);
        this._addItem("😴 Sleep (2200K)", 2200);
        this._addItem("☀ Off", null);

        this.button.connect('button-press-event', () => {
            this.menu.toggle();
        });

        Main.panel._rightBox.insert_child_at_index(this.button, 0);
    }

    _addItem(label, temp) {
        let item = new PopupMenu.PopupMenuItem(label);
        item.connect('activate', () => {
            if (temp === null) {
                this.settings.set_boolean('night-light-enabled', false);
            } else {
                this.settings.set_boolean('night-light-enabled', true);
                this.settings.set_uint('night-light-temperature', temp);
            }
        });
        this.menu.addMenuItem(item);
    }

    disable() {
        this.menu.destroy();
        this.button.destroy();
    }
}
