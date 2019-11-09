class Sound {

    private readonly _sound: HTMLAudioElement;

    constructor(src: any) {
        this._sound = document.createElement('audio');
        this._sound.src = src;
        this._sound.setAttribute('preload', 'auto');
        this._sound.setAttribute('controls', 'none');
        this._sound.style.display = 'none';
        document.body.appendChild(this._sound);
    }

    play() {
        return this._sound.play();
    }

    stop() {
        return this._sound.pause();
    }
}

export {Sound};
