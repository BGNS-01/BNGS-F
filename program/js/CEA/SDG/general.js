document.getElementById('Type').addEventListener("change", function (event) {
      TypeDiv()
});

function TypeDiv() {
      var Type = document.getElementById("Type").value;
      if (Type == "Minas") {
            document.getElementById("MaterialTypeDIV").hidden = false
            document.getElementById("ExtractionPrice3DIV").hidden = false
            document.getElementById("ExtractionPriceDIV").hidden = false
      }
      else {
            document.getElementById("MaterialTypeDIV").hidden = true
            document.getElementById("ExtractionPrice3DIV").hidden = true
            document.getElementById("ExtractionPriceDIV").hidden = true

      }
}

function CardIdentity() {
      axios.get(`${url}/SDGClients/CardIdentity/${document.getElementById("Identity").value}`, {
            responseType: 'json'
      })
            .then(function (res) {
                  identity()
                  document.getElementById("Tenant").readOnly = true
                  document.getElementById("Tenant").value = res.data.tenant
                  document.getElementById("Phone").value = res.data.phone
                  document.getElementById("Representative").value = res.data.representative

            })
            .catch(function (error) {
                  identity()
                  document.getElementById("Tenant").readOnly = false
            });
}

function DateExpirationTime() {
      var DateEntry = document.getElementById("DateEntry").value
      var Time = +document.getElementById("Time").value
      document.getElementById("DateExpiration").value = Calculate(DateEntry, Time)

      axios.get(`${url}/SDGRegister/CalculateStatus/${document.getElementById("DateExpiration").value}`, {
            responseType: 'json'
      })
            .then(function (res) {
                  document.getElementById("Status").value = res.data

            })
}

function StatusListVencidos() {

      axios.get(`${url}/SDGRegister/StatusListVencidos`, {
            responseType: 'json'
      })
            .then(function (res) {
                  document.getElementById("alertObservation").innerHTML = `Vencidas ${res.data}`
            })
}

function Calculate(date, years) {
      var elem = date.split('-')
      dia = +elem[0] + years
      mes = elem[1]
      year = elem[2]
      return `${dia}-${mes}-${year}`
}

function identity() {
      var identity = document.getElementById('Identity').value
      switch (true) {
            case identity.length < 11:
                  break;
            case identity.length == 11:
                  document.getElementById('Identity').value = [identity.slice(0, 3), '-', identity.slice(3, 10), '-', identity.slice(10, 11)].join('')
                  break;
            case identity.length == 13:
                  break;
      }
}

const toBase64 = file => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
});

function confirmDocumentLength(files, Link) {
      debugger
      if (files.length == 0)
            window.location.replace('./List.html')
      else
            for (var i = 0; i < files.length; i++) {
                  generateDocument(files, i, Link)
            }
}

function generateDocument(files, i, id) {
      var formData = new FormData();
      var temp;
      toBase64(files[i]).then(data => {

            var that = this;
            that.temp = data;

            // console.log( that.temp );
            formData.append('name', files[i].name);
            formData.append('BASE64', '');
            formData.append('fileData', that.temp);
            formData.append('sDGRegisterID', id);
            $.ajax({
                  url: `${url}/SDGDocument/Post`,
                  type: "POST",
                  data: formData,
                  headers: { Authorization: "Basic Qk5HU2NvbnRyb2x1c2VyMTpCbmdzJDIwMjIjMTIz" },
                  contentType: false,
                  processData: false,
                  error: function () {
                        swal({
                              title: "Error de Connection",
                              text: "Contactarse con Mesa de Ayuda",
                              icon: "error",
                        });
                  },
                  success: function () {
                        if (files.length - 1 == i) {
                              window.location.replace('./List.html')
                        }
                  }
            });

      });
}

function editionDate(date) {
      var elem = date.split('-')
      dia = elem[0]
      mes = elem[1]
      year = elem[2]
      return `${year}-${mes}-${dia}`
}

function UnitList(Id, get) {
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
                        el.value = data[i].name;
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
