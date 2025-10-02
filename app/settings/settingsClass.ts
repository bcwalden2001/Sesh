
export class SettingsClass {
    private _id: string;
    private _value: string;

    constructor(id: string, value: string) {
        this._id = id;
        this._value = value;
    }

    get id(): string {
        return this._id;
    }

    set id(id: string) {
        this._id = id;
    }

    get value(): string {
        return this._value;
    }

    set value(value: string) {
        this._value = value;
    }
}

// Data representing each settings option in the FlatList
export let SETTINGS_DATA: SettingsClass[] = [
    new SettingsClass("general", "General"),
    new SettingsClass("account", "Account"),
    new SettingsClass("notifications", "Notifications"),
    new SettingsClass("language", "Language"),
    new SettingsClass("privacy", "Privacy"),
    new SettingsClass("reportBug", "Report bug"),
    new SettingsClass("about", "About")
];
