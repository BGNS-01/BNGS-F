//Cargar el Valor de la Photo
var loadFile = function (event, id) {
      var image = document.getElementById(id);
      image.src = URL.createObjectURL(event.target.files[0]);
}

//Function Convertir Photo en Base64
function Img(Photo) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      // Set width and height
      canvas.width = 500;
      canvas.height = 300;
      // Draw the image
      ctx.drawImage(Photo, 0, 0, canvas.width, canvas.height);
      var dataURL = canvas.toDataURL("image/png");
      Photo = dataURL.replace(/^data:image\/(png|jpg);base64,/, "")
      return Photo
}

//Eliminar Photo
function deleteI(output) {
      debugger
      document.getElementById(output).src = ""
}

// funcion para Cargar Classification al campo <select>
function ProvinceID() {
      var select = document.getElementById("ProvinceID");
      axios.get(`${url}/Province/GetAll`, {
            responseType: 'json'
      })
            .then(function (res) {
                  var data = res.data;
                  for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                  }
                  $('#ProvinceID').selectpicker('refresh');
            })
}

function Municipalities() {
      var select = document.getElementById("MunicipalityID");
      axios.get(`${url}/Municipalities/GetByProvince/${document.getElementById("ProvinceID").value}`, {
            responseType: 'json'
      })
            .then(function (res) {
                  removeOptions(select)
                  var data = res.data;
                  for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                  }
                  $('#MunicipalityID').selectpicker('refresh');
                  MunicipalDistrict()
            })

}

function MunicipalDistrict() {
      var select = document.getElementById("MunicipalDistrictID");
      axios.get(`${url}/MunicipalDistrict/GetByMunicipality/${document.getElementById("MunicipalityID").value}`, {
            responseType: 'json'
      })
            .then(function (res) {
                  removeOptions(select)
                  var data = res.data;
                  for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                  }
                  $('#MunicipalDistrictID').selectpicker('refresh');
            })
            .catch(function (error) {
                  removeOptions(select)
            });

}

function Sectors(sector) {
      var select = document.getElementById("SectorList");
      axios.get(`${url}/RSSector/GetByID/${document.getElementById("MunicipalDistrictID").value}`, {
            responseType: 'json'
      })
            .then(function (res) {
                  debugger
                  removeOptions(select)
                  var data = res.data;
                  for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                  }
                  var opt = 'OTROS'
                  var option = document.createElement("option");
                  option.textContent = opt;
                  option.value = '-1';
                  select.appendChild(option);
                  $('#SectorList').selectpicker('refresh');

                  if (sector != '' || sector != 0) {
                        document.getElementById('SectorList').value = sector
                        $('select').selectpicker('refresh');
                  }
            })

}

function Imagebase64(Photo) {
      if (Photo == "") {
            document.getElementById("imgae").src = "/images/white.PNG"
            Photo = document.getElementById("imgae")
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            // Set width and height
            canvas.width = 500;
            canvas.height = 300;
            // Draw the image
            ctx.drawImage(Photo, 0, 0, canvas.width, canvas.height);
            var dataURL = canvas.toDataURL("image/jpeg");
            Photo = dataURL.replace(/^data:image\/(png|jpg);base64,/, "")
            return Photo
      } else {
            return Photo
      }
}

function save() {
      var Name = document.getElementById('Name').value
      var ProvinceID = +document.getElementById('ProvinceID').value
      var MunicipalDistrictID = +document.getElementById('MunicipalDistrictID').value
      var MunicipalityID = +document.getElementById('MunicipalityID').value
      var Sector = document.getElementById('Sector').value
      var SectorList = document.getElementById('SectorList').value
      var Parcel = document.getElementById('Parcel').value
      var DC = document.getElementById('DC').value
      var Area = +document.getElementById('Area').value
      var Ocupation = document.getElementById('Ocupation').value
      var EstimatedCost = +document.getElementById('EstimatedCost').value
      var Status = document.getElementById('Status').value
      var Use = document.getElementById('Use').value
      var User = localStorage.getItem("User")
      var DateN = new Date().toISOString().slice(0, 10);
      var Initial = editionDate(document.getElementById('Initial').value)
      var Conclusion = editionDate(document.getElementById('Conclusion').value)
      var Note = document.getElementById('Note').value
      var Photo1 = document.getElementById('output').src
      var Photo2 = document.getElementById('output1').src
      var Photo3 = document.getElementById('output2').src
      var Photo4 = document.getElementById('output3').src
      var Photo5 = document.getElementById('output4').src
      var Photo6 = document.getElementById('output5').src
      var Photo7 = document.getElementById('output6').src
      if (Photo1 != '') {
            Photo1 = Img(document.getElementById('output'))
      }
      if (Photo2 != '') {
            Photo2 = Img(document.getElementById('output1'))
      }
      if (Photo3 != '') {
            Photo3 = Img(document.getElementById('output2'))
      }
      if (Photo4 != '') {
            Photo4 = Img(document.getElementById('output3'))
      }
      if (Photo5 != '') {
            Photo5 = Img(document.getElementById('output4'))
      }
      if (Photo6 != '') {
            Photo6 = Img(document.getElementById('output5'))
      }
      if (Photo7 != '') {
            Photo7 = Img(document.getElementById('output6'))
      }

      switch (true) {
            case SectorList != '' && Sector == '':
                  saveData(ProvinceID, MunicipalityID, +SectorList, $("#SectorList option:selected").text(), Parcel, DC, Area, Ocupation, EstimatedCost, Status, Use, User, DateN, Initial, Conclusion, Photo1, Photo2, Photo3, Photo4, Photo5, Photo6, Photo7, Name, MunicipalDistrictID, Note)
                  break;
            case SectorList == '' && Sector == '':
                  saveData(ProvinceID, MunicipalityID, 0, 'N/A', Parcel, DC, Area, Ocupation, EstimatedCost, Status, Use, User, DateN, Initial, Conclusion, Photo1, Photo2, Photo3, Photo4, Photo5, Photo6, Photo7, Name, MunicipalDistrictID, Note)
                  break;
            default:
                  axios.post(`${url}/RSSector/Post`, {
                        Name: Sector,
                        MunicipalDistrict: MunicipalDistrictID
                  }).then(function (response) {
                        saveData(ProvinceID, MunicipalityID, response.data, Sector, Parcel, DC, Area, Ocupation, EstimatedCost, Status, Use, User, DateN, Initial, Conclusion, Photo1, Photo2, Photo3, Photo4, Photo5, Photo6, Photo7, Name, MunicipalDistrictID, Note)
                  }).catch(function (error) {
                        if (error.response) {
                              swal({
                                    title: "Error de Connection",
                                    text: "Contactarse con Mesa de Ayuda",
                                    icon: "error",
                              });
                        }
                  });
                  break;
      }
}

//De Fehca Input a Lista
function editionDate(date) {
      if (date == "" || date == null || date == 'null') {
            return ""
      } else {
            var elem = date.split('-')
            day = elem[0]
            month = elem[1]
            year = elem[2]
            elem = `${year}-${month}-${day}`
            return elem
      }
}

function editionDate2(date) {
      if (date == "" || date == null || date == 'null') {
            return ""
      } else {
            var elem = date.split('-')
            day = elem[0]
            month = elem[1]
            year = elem[2]
            elem = `${day}-${month}-${year}`
            return elem
      }
}

document.getElementById('SectorList').addEventListener("change", function (event) {
      if (document.getElementById('SectorList').value == '-1') {
            document.getElementById('Sector').hidden = false
      }
      else {
            document.getElementById('Sector').hidden = true
      }

})

document.getElementById('ProvinceID').addEventListener("change", Municipalities);
document.getElementById('MunicipalityID').addEventListener("change", MunicipalDistrict);
document.getElementById('MunicipalDistrictID').addEventListener("change", Sectors);



document.getElementById('Name').addEventListener("keyup", function (event) {
      if (event.keyCode === 13) {
            event.preventDefault();
            $("#Status").focus();
      }
});

document.getElementById('Parcel').addEventListener("keyup", function (event) {
      if (event.keyCode === 13) {
            event.preventDefault();
            $("#DC").focus();
      }
});

document.getElementById('DC').addEventListener("keyup", function (event) {
      if (event.keyCode === 13) {
            event.preventDefault();
            $("#Area").focus();
      }
});

document.getElementById('Area').addEventListener("keyup", function (event) {
      if (event.keyCode === 13) {
            event.preventDefault();
            $("#EstimatedCost").focus();
      }
});

document.getElementById('Ocupation').addEventListener("change", function (event) {

      $("#Use").focus();
});
document.getElementById('Use').addEventListener("keyup", function (event) {
      if (event.keyCode === 13) {
            event.preventDefault();
            $("#Note").focus();
      }
});