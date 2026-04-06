function createAlert(title, summary, details, severity, dismissible, autoDismiss, appendToId, time, timeminis) {
      var iconMap = {
            info: "fa fa-info-circle",
            success: "fa fa-thumbs-up",
            warning: "fa fa-exclamation-triangle",
            danger: "fa ffa fa-exclamation-circle"
      };

      var iconAdded = false;

      var alertClasses = ["alert", "animated", "flipInX"];
      alertClasses.push("alert-" + severity.toLowerCase());

      if (dismissible) {
            alertClasses.push("alert-dismissible");
      }

      var msgIcon = $("<i />", {
            "class": iconMap[severity] // you need to quote "class" since it's a reserved keyword
      });

      var msg = $("<div />", {
            "class": alertClasses.join(" ") // you need to quote "class" since it's a reserved keyword
      });

      if (title) {
            var msgTitle = $("<h4 />", {
                  html: title
            }).appendTo(msg);

            if (!iconAdded) {
                  msgTitle.prepend(msgIcon);
                  iconAdded = true;
            }
      }

      if (summary) {
            var msgSummary = $("<strong />", {
                  html: summary
            }).appendTo(msg);

            if (!iconAdded) {
                  msgSummary.prepend(msgIcon);
                  iconAdded = true;
            }
      }

      if (details) {
            var msgDetails = $("<p />", {
                  html: details
            }).appendTo(msg);

            if (!iconAdded) {
                  msgDetails.prepend(msgIcon);
                  iconAdded = true;
            }
      }


      if (dismissible) {
            var msgClose = $("<span />", {
                  "class": "close", // you need to quote "class" since it's a reserved keyword
                  "data-dismiss": "alert",
                  html: "<i class='fa fa-times-circle'></i>"
            }).appendTo(msg);
      }

      $('#' + appendToId).prepend(msg);
      setTimeout(function () {
            msg.addClass("flipOutX");
            setTimeout(function () {
                  msg.remove();
            }, time);
      }, time);

      if (autoDismiss) {
            setTimeout(function () {
                  msg.addClass("flipOutX");
                  setTimeout(function () {
                        msg.remove();
                  }, timeminis);
            }, timeminis);
      }
}

function waiting() {
      swal({
            title: "Espere unos segundos..",
            text: "No presione nada",
            icon: "warning",
            buttons: false
      });
}

function formatter(num) {
      num = +num
      num = num.toFixed(2)
      num = Intl.NumberFormat("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
      }).format(num)
      return num
}

function formatterNum(num) {
      num = +num
      num = Intl.NumberFormat("en-US", {
      }).format(num)
      return num
}

//Function Convertir Photo en Base64
function uniquePhoto(Photo) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      // Set width and height
      canvas.width = Photo.width;;
      canvas.height = Photo.height;
      // Draw the image
      ctx.drawImage(Photo, 0, 0, canvas.width, canvas.height);
      var dataURL = canvas.toDataURL("image/jpeg");
      if (Photo.src == "") {
            return ""
      } else {
            Photo = dataURL.replace(/^data:image\/(png|jpg);base64,/, "")
            return Photo
      }
}

//Eliminar Photo
function deletePhoto(output) {
      document.getElementById(output).src = ""
      document.getElementById('l2').src = ""
}

//Cargar el Valor de la Photo
var loadFile = function (event, id) {
      var pdf = document.getElementById('output');
      pdf.src = URL.createObjectURL(event.target.files[0]);
      document.getElementById('l2').src = pdf.src
};

// Refrescar Tabla
function refreshTable(tableId, urlData) {
      axios.get(`${urlData}`, {
            responseType: 'json'
      })
            .then(function (res) {
                  var json = res.data
                  table = $(tableId).dataTable();
                  oSettings = table.fnSettings();
                  table.fnClearTable(this);

                  for (var i = 0; i < json.length; i++) {
                        table.oApi._fnAddData(oSettings, json[i]);
                  }

                  oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                  table.fnDraw();
            });
}

function removeOptions(selectElement) {
      var i, L = selectElement.options.length - 1;
      for (i = L; i >= 1; i--) {
            selectElement.remove(i);
      }
}

function removeOp(selectElement) {
      var i, L = selectElement.options.length;
      for (i = L; i >= 1; i--) {
            selectElement.remove(i);
      }
}

function List(Id, get) {
      var select = document.getElementById(Id);
      axios.get(`${url}/${get}/GetAll`, {
            responseType: 'json'
      })
            .then(function (res) {
                  var data = res.data;
                  for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var el = document.createElement("option");
                        el.textContent = opt;
                        el.value = data[i].id;
                        el.className = 'List'
                        select.appendChild(el);
                  }
                  $(`#${Id}`).selectpicker('refresh');
            })
            .catch(function (error) {
                  if (error.response) {
                        swal({
                              title: "Error de Connection",
                              text: "Contactarse con Mesa de Ayuda",
                              icon: "error",
                        });
                  }
            });
}

function formatDateToString(date) {
      var dd = (date.getDate() < 10 ? '0' : '')
            + date.getDate();

      var MM = ((date.getMonth() + 1) < 10 ? '0' : '')
            + (date.getMonth() + 1);

      return `${dd}-${MM}-${date.getFullYear()}`
}

function upperLetter(id) {
      let element = document.getElementById(id);
      element.value = element.value.toUpperCase();
  }