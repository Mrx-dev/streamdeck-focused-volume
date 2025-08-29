import { action, DialRotateEvent, SingletonAction } from "@elgato/streamdeck";


@action({ UUID: "com.mrxdev.focused-volume.volume" })
export class Volume extends SingletonAction<VolumeSettings> {
 override onDialRotate(ev: DialRotateEvent<VolumeSettings>): Promise<void> | void {
	// Code here.
 }
}

/**
 * Settings for {@link Volume}.
 */
type VolumeSettings = {
	count?: number;
	incrementBy?: number;
};
