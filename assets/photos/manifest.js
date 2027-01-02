/* Real photos per business type. Put files in this folder named <type>-0.jpg, <type>-1.jpg ...
   then list how many each type has here, for example:  salon: 4, clinic: 3
   Types with no entry keep the drawn pictures. Use only photos you are allowed to use commercially. */
window.DVPhotos = {
  ca: 4,
  photo: 4,
  wedding: 4,
  interior: 4,
  furniture: 4,
  mobile: 4,
  pharmacy: 4,
  bakery: 3,
  repair: 4,
  gym: 4,
  grocery: 4,
  shop: 4,
  trade: 4,
  jewel: 4,
  food: 4,
  coach: 4,
  clinic: 4,
  care: 4
};

/* Types that reuse another type's photos, as [type, first picture]. Only where the scene genuinely fits. */
window.DVPhotoAlias = { diamond: ["jewel", 1], sweets: ["food", 1], catering: ["food", 2], school: ["coach", 1], skill: ["coach", 3], service: ["repair", 1] };
window.DVPhotoUrl = function (type, i) {
  var a = window.DVPhotoAlias[type], t = a ? a[0] : type, n = window.DVPhotos[t];
  return n ? "assets/photos/" + t + "-" + (((a ? a[1] : 0) + i) % n) + ".jpg" : "";
};
