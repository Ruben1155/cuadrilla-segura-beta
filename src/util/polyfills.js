if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (a, e, t, n, i = 0) {
    let o = Math.max(0, Math.min(typeof i == 'number' ? i : (i?.[0] ?? 0), t / 2, n / 2));
    this.moveTo(a + o, e);
    this.arcTo(a + t, e, a + t, e + n, o);
    this.arcTo(a + t, e + n, a, e + n, o);
    this.arcTo(a, e + n, a, e, o);
    this.arcTo(a, e, a + t, e, o);
    this.closePath();
    return this;
  };
}
