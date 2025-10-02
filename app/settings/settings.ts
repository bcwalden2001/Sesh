
export class Settings {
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
export let SETTINGS_DATA: Settings[] = [
    new Settings("general", "General"),
    new Settings("account", "Account"),
    new Settings("notifications", "Notifications"),
    new Settings("language", "Language"),
    new Settings("privacy", "Privacy"),
    new Settings("reportBug", "Report bug"),
    new Settings("about", "About")
];
