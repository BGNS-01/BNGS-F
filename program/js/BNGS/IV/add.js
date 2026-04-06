switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()
            
            var PDF = ""

            const fileInput = document.querySelector('input');
            
            fileInput.addEventListener('change', (e) => {
                  const file = e.target.files[0];

                  const reader = new FileReader();
                  reader.onloadend = () => {
                        PDF = reader.result
                  };
                  reader.readAsDataURL(file);
            });

            function save() {
                  var Type = document.getElementById("Type").value
                  waiting()
                  if (Type == "") {
                        swal({
                              title: "Seleccione el Tipo de Dato",
                              icon: "warning",
                        });
                  }
                  if (PDF == "") {
                        swal({
                              title: "Agregue un archivo para continuar",
                              icon: "warning",
                        });
                  } else {
                        axios.post(`${url}/ITransactionals/Post/${localStorage.getItem("User")}`, {
                              PdfString: PDF,
                              Type: Type
                        }).then(function (response) {
                              swal({
                                    title: "Documentos cargados",
                                    icon: "success",
                                    timer: 3000
                              });
                              window.location.replace(`./List.html`)
                        })
                              .catch(function (error) {
                                    if (error.response) {
                                          swal({
                                                title: "Verifique el archivo excel adjuntado",
                                                icon: "error",
                                          });
                                    }
                              });

                  }
            }
            break;
}

