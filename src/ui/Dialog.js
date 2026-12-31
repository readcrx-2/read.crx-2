let Dialog;
const createConfirmDialog = ({
  message,
  labelOk = "はい",
  labelNo = "いいえ",
}) => {
  const $spacerTop = $__("div").addClass("dialog_spacer");
  const $body = $__("div").addClass("dialog_body");
  const $message = $__("div").addClass("dialog_message");
  $message.textContent = message;
  const $bottom = $__("div").addClass("dialog_bottom");
  const $ok = $__("button").addClass("dialog_ok");
  $ok.textContent = labelOk;
  const $no = $__("button").addClass("dialog_no");
  $no.textContent = labelNo;
  $bottom.addLast($ok, $no);
  $body.addLast($message, $bottom);
  const $spacerBottom = $__("div").addClass("dialog_spacer");
  return [$spacerTop, $body, $spacerBottom];
};

export default (Dialog = (method, prop) =>
  new Promise(function (resolve, reject) {
    //prop.message, prop.labelOk, prop.labelNo
    if (method === "confirm") {
      const $dialog = $__("div");
      $dialog.setClass("dialog dialog_confirm dialog_overlay");
      $dialog.addLast(...createConfirmDialog(prop));
      $dialog.C("dialog_ok")[0].on("click", function () {
        $dialog.remove();
        return resolve(true);
      });
      $dialog.C("dialog_no")[0].on("click", function () {
        $dialog.remove();
        return resolve(false);
      });
      document.body.addLast($dialog);
      $dialog.C("dialog_no")[0].focus();
    } else {
      reject();
    }
  }));
