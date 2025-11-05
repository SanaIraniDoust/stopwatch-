function Sw() {
    let startTime = 0;
    let stopTime = 0;
    let duration = 0;

    this.start = function () {
        if (startTime > 0) throw new Error("This is already strated");
        startTime = new Date().getTime();
        stopTime = 0;
    };

    this.stop = function () {
        if (stopTime > 0) throw new Error("This is already stopped");
        stopTime = new Date().getTime();
        duration += (stopTime - startTime) / 1000;
        startTime = 0;
    };

    this.reset = function () {
        startTime = 0;
        stopTime = 0;
        duration = 0;
    };

    Object.defineProperty(this, "duration", {
        get: function () {
            return duration;
        },
    });
}
