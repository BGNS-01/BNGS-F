switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/Formularios/GetCode`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              document.getElementById("Code").value = res.data
                              axios.get(`${url}/Formularios/GetDate`, {
                                    responseType: 'json'
                              })
                                    .then(function (res) {
                                          document.getElementById("Date").value = res.data
                                    })
                                    .catch(function (error) {
            
                                          //En caso de Error
                                          if (error.response) {
                                                swal({
                                                      title: "Error de Connection",
                                                      text: "Contactarse con Mesa de Ayuda",
                                                      icon: "error",
                                                });
                                          }
                                    });
                        })
                        .catch(function (error) {

                              //En caso de Error
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
            }

            /* Crear Registro de Informe*/
            function save() {

                  //Espere unos segundos
                  waiting()

                  //Valores de los Inputs
                  var Subject = document.getElementById("Subject").value;
                  var Attached = document.getElementById("Attached").value;
                  var Observations = document.getElementById("Observations").value;
                  

                  if (Subject == '' || Attached == '') {
                        //Alerta de Guardar
                        swal({
                              title: "Llenar los campos obligatorios *",
                              icon: "warning",
                        });

                  } else {

                        /* Crear Usuario */
                        axios.post(`${url}/Formularios/Post`, {
                              Code: document.getElementById("Code").value,
                              Subject: Subject,
                              Attached: Attached,
                              Observations: Observations,
                              Date: "",
                              User: localStorage.getItem("User"),
                        }).then(function (response) {
                              window.location.replace('./List.html')

                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
                  }
            }

            break;
}