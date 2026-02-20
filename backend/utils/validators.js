function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function toInt(v) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : NaN;
}

function badRequest(code) {
  const err = new Error(code);
  err.statusCode = 400;
  return err;
}

function validateCreateContent(body) {
  const { slug, title, type, access, priceKES } = body ?? {};

  if (!isNonEmptyString(slug)) throw badRequest("INVALID_SLUG");
  if (!isNonEmptyString(title)) throw badRequest("INVALID_TITLE");
  if (!isNonEmptyString(type)) throw badRequest("INVALID_TYPE");

  const allowedTypes = ["video", "audio"];
  if (!allowedTypes.includes(type)) {
    throw badRequest("TYPE_MUST_BE_video_OR_audio");
  }

  const allowedAccess = ["FREE", "PAID"];
  if (!allowedAccess.includes(access)) {
    throw badRequest("ACCESS_MUST_BE_FREE_OR_PAID");
  }

  let price = 0;
  
  // FREE content must be price 0
  if (access === "FREE") {
    price = 0;
  }
  
  // PAID content must have price >= 25
  if (access === "PAID") {
    price = toInt(priceKES);
    if (!Number.isFinite(price)) throw badRequest("INVALID_PRICE");
    if (price < 25) throw badRequest("MIN_PRICE_IS_25_KES");
  }

  return {
    slug: slug.trim(),
    title: title.trim(),
    description: isNonEmptyString(body.description)
      ? body.description.trim()
      : null,
    type,
    access,
    priceKES: price,
    vimeoId: isNonEmptyString(body.vimeoId) ? body.vimeoId.trim() : null,
    videoUrl: isNonEmptyString(body.videoUrl) ? body.videoUrl.trim() : null,
  };
}

function validateUpdateContent(body) {
  const out = {};

  if (body.slug !== undefined) {
    if (!isNonEmptyString(body.slug)) throw badRequest("INVALID_SLUG");
    out.slug = body.slug.trim();
  }

  if (body.title !== undefined) {
    if (!isNonEmptyString(body.title)) throw badRequest("INVALID_TITLE");
    out.title = body.title.trim();
  }

  if (body.description !== undefined) {
    out.description = isNonEmptyString(body.description)
      ? body.description.trim()
      : null;
  }

  if (body.type !== undefined) {
    const allowedTypes = ["video", "audio"];
    if (!allowedTypes.includes(body.type)) {
      throw badRequest("TYPE_MUST_BE_video_OR_audio");
    }
    out.type = body.type;
  }

  if (body.access !== undefined) {
    const allowedAccess = ["FREE", "PAID"];
    if (!allowedAccess.includes(body.access)) {
      throw badRequest("ACCESS_MUST_BE_FREE_OR_PAID");
    }
    out.access = body.access;
    
    if (body.access === "FREE") {
      out.priceKES = 0;
    }
  }

  if (body.priceKES !== undefined) {
    const price = toInt(body.priceKES);
    if (!Number.isFinite(price)) throw badRequest("INVALID_PRICE");
    
    if (body.access === "PAID" || body.access === undefined) {
      if (price < 25) throw badRequest("MIN_PRICE_IS_25_KES");
    }
    
    out.priceKES = price;
  }

  if (body.vimeoId !== undefined) out.vimeoId = body.vimeoId;
  if (body.videoUrl !== undefined) out.videoUrl = body.videoUrl;

  return out;
}

module.exports = {
  validateCreateContent,
  validateUpdateContent,
};