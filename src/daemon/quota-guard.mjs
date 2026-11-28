// RetrieveUserQuotaSummary({ forceRefresh: true }) (host)
// RPC forceRefresh: true,  >= 60s :
// cache；cache, fallbackrefresh {}。

export const MIN_QUOTA_FORCE_REFRESH_COOLDOWN_MS = 60_000;

export class QuotaForceRefreshGuard {
  constructor({ cooldownMs = MIN_QUOTA_FORCE_REFRESH_COOLDOWN_MS, now = Date.now } = {}) {
    const parsed = Number(cooldownMs);
    this.cooldownMs =
      Number.isFinite(parsed) && parsed >= MIN_QUOTA_FORCE_REFRESH_COOLDOWN_MS
        ? parsed
        : MIN_QUOTA_FORCE_REFRESH_COOLDOWN_MS;
    this.now = typeof now === 'function' ? now : Date.now;
    this._lastForceRefreshAt = -Infinity;
    this._cachedResult = null;
    this._cachedAt = -Infinity;
  }

  /**
   * RetrieveUserQuotaSummary :
   * - forceRefresh (successcache)；
   * - forceRefresh: true 60s :
   * - :  forceRefresh: true,  60s ；
   * - cache:  cached(0 host RPC)；
   * - cache: fallback { forceRefresh: false }(forceRefresh)。
   */
  prepare(body = {}) {
    const wantsForce = Boolean(body && typeof body === 'object' && body.forceRefresh === true);
    if (!wantsForce) {
      return {
        action: 'forward',
        body: body && typeof body === 'object' ? { ...body, forceRefresh: false } : {},
        downgraded: false,
      };
    }

    const nowMs = this.now();
    const elapsedSinceForce = nowMs - this._lastForceRefreshAt;
    if (elapsedSinceForce < this.cooldownMs) {
      const hasFreshCache =
        this._cachedResult !== null && nowMs - this._cachedAt < this.cooldownMs;
      if (hasFreshCache) {
        return {
          action: 'cached',
          result: this._cachedResult,
          remainingMs: Math.max(0, this.cooldownMs - elapsedSinceForce),
          downgraded: true,
        };
      }
      const nextBody = { ...(body && typeof body === 'object' ? body : {}) };
      delete nextBody.forceRefresh;
      return {
        action: 'forward',
        body: nextBody,
        remainingMs: Math.max(0, this.cooldownMs - elapsedSinceForce),
        downgraded: true,
      };
    }

    this._lastForceRefreshAt = nowMs;
    return {
      action: 'forward',
      body: { ...(body && typeof body === 'object' ? body : {}), forceRefresh: true },
      downgraded: false,
    };
  }

  recordSuccess(result) {
    if (result && typeof result === 'object') {
      this._cachedResult = result;
      this._cachedAt = this.now();
    }
  }

  getState() {
    const nowMs = this.now();
    const remainingMs = Math.max(0, this.cooldownMs - (nowMs - this._lastForceRefreshAt));
    return {
      cooldownMs: this.cooldownMs,
      lastForceRefreshAt: Number.isFinite(this._lastForceRefreshAt) ? this._lastForceRefreshAt : 0,
      hasCache: this._cachedResult !== null,
      remainingMs,
    };
  }
}
