let myTable;
let IdGlb;
$(document).ready(function () {
    //cmbCategory();
    myTable = $('#TrmCategoryDetail').DataTable({
        searching: false,
        columnDefs: [{
            className: 'select-checkbox',
            targets: 0,
        }],
        select: {
            style: 'multi', // 'single', 'multi', 'os', 'multi+shift'
            selector: 'td:first-child',
        },
        order: [
            [1, 'asc'],
        ],
    });

    $('#excel-file').on('change', function () {
        // Get the file name and truncate if too long
        var fileName = $(this).val().split('\\').pop();
        if (fileName.length > 20) { // Example truncation length
            fileName = fileName.substring(0, 20) + '...';
        }
        // Update the label text
        $(this).next('.custom-file-label').html(fileName);
    });

    var category = $('#filterDropdown').val();
    

    if (category == "Status") {
        var values = [
            { id: '', name: 'Choose Selected' },
            { id: '1', name: 'Success' },
            { id: '0', name: 'Unsent' }
           
        ];
        var dropdown = $('#filterValue');

        // Kosongkan opsi saat ini
        dropdown.empty();

       
        // Tambahkan opsi dari data categories
        values.forEach(function (value) {
            if (value.id == "0")
                dropdown.append('<option selected value="' + value.id + '">' + value.name + '</option>');
            else
                dropdown.append('<option  value="' + value.id + '">' + value.name + '</option>');
        });

        
        TrmCategoryDetail(category, "0");
    }

  

    $('#btnUploadExcel').click(function (e) {
       
      
        $.blockUI();
        e.preventDefault();
        // Assuming #excel-file is your file input element
        var fileInput = $('#excel-file')[0]; // Access the DOM element
        var file = fileInput.files[0]; // Get the selected file
        if (file == undefined) {
            alert("Please selected File upload");
            $.unblockUI();
            return false;
        }
        if (file) {
            var reader = new FileReader();

            reader.onload = function (e) {
                var data = new Uint8Array(e.target.result);
                var workbook = XLSX.read(data, { type: 'array' });
                var sheetName = workbook.SheetNames[0];
                var sheet = workbook.Sheets[sheetName];
                var jsonData = XLSX.utils.sheet_to_json(sheet, { raw: true });
                console.log(jsonData); // Output the parsed data to console


                jsonData.forEach(function (item) {
                    // Replace double quotes in the Message field
                    item.Message = item.Message.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
                });
               

                $.ajax({
                    type: "POST",
                    url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterComboUpload",
                    data: "{TrxID:'', TrxUserName: '" + JSON.stringify(jsonData) + "', TrxAction: 'UIDESKUpload'}",
                    //data: JSON.stringify(jsonData),
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function (data) {
                       // var json = JSON.parse(data.d);
                        window.location.href = "UploadSmsBlast.aspx";
                        $.unblockUI();
                     

                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                        $.unblockUI();
                    }
                })


            };

            reader.readAsArrayBuffer(file);
        } else {
            console.log('No file selected');
        }
    });
    
    $('#filterDropdown').change(function () {
        var selectedValue = $(this).val();
        if (selectedValue == "All") {

            TrmCategoryDetail(selectedValue, "")
            $("#divValues").hide();

        }
        if (selectedValue == "Flag") {
            $("#divValues").show();
            var data = "0";

            var values = [
                { id: '', name: 'Choose Selected' },
                { id: '0', name: 'Upload' },
                { id: '1', name: 'Approved' },
                { id: '2', name: 'Sent To jatis' }

            ];
            var dropdown = $('#filterValue');

            // Kosongkan opsi saat ini
            dropdown.empty();


            // Tambahkan opsi dari data categories
            values.forEach(function (value) {
                
                    dropdown.append('<option  value="' + value.id + '">' + value.name + '</option>');
            });

           
            
           // TrmCategoryDetail(selectedValue, "0")
        }

        if (selectedValue == "Status") {
            $("#divValues").show();
            var values = [
                { id: '', name: 'Choose Selected' },
                { id: '1', name: 'Success' },
                { id: '0', name: 'Unsent' }

            ];
            var dropdown = $('#filterValue');

            // Kosongkan opsi saat ini
            dropdown.empty();


            // Tambahkan opsi dari data categories
            values.forEach(function (value) {
               
                 
                    dropdown.append('<option  value="' + value.id + '">' + value.name + '</option>');
            });



          
        }

        if (selectedValue == "CampaintName") {
            $("#divValues").show();
            $.ajax({
                type: "POST",
                url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                data: "{TrxID:'', TrxUserName: '', TrxAction: 'GetValues'}",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (data) {
                    var json = JSON.parse(data.d);
                    var i = "";
                    var dropdown = $('#filterValue');
                    dropdown.empty();
                    dropdown.append('<option  value="">Choose Selected</option>');
                  
                    for (i = 0; i < json.length; i++) {

                        dropdown.append('<option  value="' + json[i].name + '">' + json[i].name + '</option>');

                    }

                },
                error: function (xmlHttpRequest, textStatus, errorThrown) {
                    console.log(xmlHttpRequest.responseText);
                    console.log(textStatus);
                    console.log(errorThrown);
                }
            })

          



          
        }

    });

    $('#filterValue').change(function () {
        var category = $('#filterDropdown').val();
        var selectedValue = $(this).val();

        //alert(category +"  " +selectedValue);
        TrmCategoryDetail(category, selectedValue);

    });
   

    $("#btnScheduleJob").click(function (event) {
        event.preventDefault();

        $("#modal-scheduler").modal('show');

        IdGlb = $.map(myTable.rows('.selected').data(), function (item) {
            return item[0]
        });

        
    });
});



function download(e) {
    e.preventDefault();
    window.location.href = "/Apps/Template/TemplateSmsBlast.xlsx'";
}





function TrmCategoryDetail(category,data) {
   
      
    
    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'" + category +"', TrxUserName: '" + data + "', TrxAction: 'UIDESK207'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = "";

            myTable.clear().draw();
            for (i = 0; i < json.length; i++) {

                var d = new Date(json[i].createdate);
                var milisegundos = parseInt(json[i].createdate.replace("/Date(", "").replace(")/", ""));
                var newDate = new Date(milisegundos).toLocaleDateString("en-UE");
                var newTime = new Date(milisegundos).toLocaleTimeString("en-UE");
                var ConverTanggal = newDate + ' ' + newTime

                //let urlClick = "<div class='dropdown'>" +
                //    "<a data-toggle='dropdown' href='#'><i class='ti-more-alt rotate-90 text-black'></i></a>" +
                //    "<div class='dropdown-menu dropdown-menu-right'>" +
                //    "<a class='dropdown-item' href='#' onclick=showdelete('" + json[i].id + "')><i class='fa fa-trash'></i> delete</a>" +
                //    "<a class='dropdown-item' href='#' onclick=showUpdate('" + json[i].id +"')><i class='fa fa-edit'></i> delete</a>" +
                //    "</div>" +
                //    "</div>"
                var urlClick = "<div class='dropdown'>" +
                    "<a data-toggle='dropdown' href='#'><i class='ti-more-alt rotate-90 text-black'></i></a>" +
                    "<div class='dropdown-menu dropdown-menu-right'>";

                if (json[i].status == "" || json[i].status == null) {
                    urlClick += "<a class='dropdown-item' href='#' onclick=showUpdate('" + json[i].id + "')><i class='fa fa-edit'></i> Update</a>";
                }

                urlClick += "<a class='dropdown-item' href='#' onclick=showdelete('" + json[i].id + "')><i class='fa fa-trash'></i> Delete</a>" +
                    "</div>" +
                    "</div>";
                if (json[i].status == "1") {
                    var TrxParam = "<span class='badge badge-pill badge-success' style='width: 60px;'>Success</span>"
                } else {
                    var TrxParam = "<span class='badge badge-pill badge-info' style='width: 60px;'>Unsent</span>"
                }
                if (json[i].flag == "0") {
                    var flag = "Upload"
                } else if (json[i].flag == "1") {
                    var flag = "Approve"
                } else if (json[i].flag == "2") {
                    var flag = "Sent To Jatis"
                }
             
                //var chk = "<input type='checkbox' id='select'>";


                myTable.row.add([json[i].id, json[i].id_upload, json[i].phonenumber, json[i].message, flag, TrxParam, json[i].campaintName, ConverTanggal, urlClick]).draw(false);

            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })

    $('#MyTableCheckAllButton').click(function (e) {
        e.preventDefault();
        if (myTable.rows({
            selected: true
        }).count() > 0) {
            myTable.rows().deselect();
            return;
        }

        myTable.rows().select();
    });

    myTable.on('select deselect', function (e, dt, type, indexes) {
        if (type === 'row') {
            // We may use dt instead of myTable to have the freshest data.
            if (dt.rows().count() === dt.rows({
                selected: true
            }).count()) {
                // Deselect all items button.
                $('#MyTableCheckAllButton i').attr('class', 'far fa-check-square');
                return;
            }

            if (dt.rows({
                selected: true
            }).count() === 0) {
                // Select all items button.
                $('#MyTableCheckAllButton i').attr('class', 'far fa-square');
                return;
            }

            // Deselect some items button.
            $('#MyTableCheckAllButton i').attr('class', 'far fa-minus-square');
        }
    });


    $('#btnApprove').click(function (e) {
        e.preventDefault();


        swal({
            title: "Do you want to process?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        })
            .then((willDelete) => {
                if (willDelete) {

                    var ids = $.map(myTable.rows('.selected').data(), function (item) {
                        //return item[0]
                       

                       

                                    $.ajax({
                                        type: "POST",

                                        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                                        data: "{TrxID:'" + item[0] + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'UIDESK208'}",
                                        contentType: "application/json; charset=utf-8",
                                        dataType: "json",
                                        success: function (data) {
                                            var json = JSON.parse(data.d);

                                            window.location.href = "UploadSmsBlast.aspx";

                                        },
                                        error: function (xmlHttpRequest, textStatus, errorThrown) {
                                            console.log(xmlHttpRequest.responseText);
                                            console.log(textStatus);
                                            console.log(errorThrown);
                                        }
                                    })
                    });


                }
            });

       
       
    });
    $('#btnCampaint').click(function (e) {
        e.preventDefault();
      
        $("#modal-name").modal('show');

        IdGlb = $.map(myTable.rows('.selected').data(), function (item) {
            return item[0]
        });
       

       
    });
    $('#btnDelete').click(function (e) {
        e.preventDefault();
      

        e.preventDefault();


        swal({
            title: "Do you want to process?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        })
            .then((willDelete) => {
                if (willDelete) {

                    var ids = $.map(myTable.rows('.selected').data(), function (item) {
                        //return item[0]



                        $.ajax({
                            type: "POST",

                            url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                            data: "{TrxID:'" + item[0] + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'UIDESK209'}",
                            contentType: "application/json; charset=utf-8",
                            dataType: "json",
                            success: function (data) {
                                var json = JSON.parse(data.d);

                                window.location.href = "UploadSmsBlast.aspx";

                            },
                            error: function (xmlHttpRequest, textStatus, errorThrown) {
                                console.log(xmlHttpRequest.responseText);
                                console.log(textStatus);
                                console.log(errorThrown);
                            }
                        })
                    });


                }
            });
    });
}


function TrmSelectCategoryDetail(TrxID) {
    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/SelectedTransactionTrmCategoryDetail",
        data: "{TrxID:'" + $("#ContentPlaceHolder1_TrxID").val() + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxName: '-', TrxStatus: '-'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = "";

            for (i = 0; i < json.length; i++) {

                $('#cmbCategory option:selected').text(json[i].CategoryName);
                $("#cmbCategoryType option:selected").text(json[i].CategoryType);
                $('#TxtCategoryTypeName').val(json[i].SubName);
                $("#cmbStatus option:selected").text(json[i].Status);

                $("#ContentPlaceHolder1_Hd_CmbCategory").val(json[i].CategoryID);
                $("#ContentPlaceHolder1_Hd_CmbCategoryType").val(json[i].SubCategory1ID);
                $("#ContentPlaceHolder1_Hd_Status").val(json[i].NA);

            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })

    
}


function cmbCategory() {
    var cmbCategorySource = $('#cmbCategory');
    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmDropdown",
        data: "{TrxID:'UideskIndonesia', TrxUserName: '" + $("#hd_sessionLogin").val() + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = "";

            cmbCategorySource.empty();
            cmbCategorySource.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {

                resultCategory = '<option value="' + json[i].CategoryID + '">' + json[i].Name + '</option>';
                cmbCategorySource.append(resultCategory);

            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}


async function cmbCategoryChangebyId(Id,subId) {


    var JenisKondisi = "AllWhereData";
    var cmbCategoryType = $('#cmbCategoryType');
    var selectedText = $("#cmbCategory").find("option:selected").text();
    var selectedValue = $("#cmbCategory").val();
    $("#ContentPlaceHolder1_Hd_CmbCategory").val(selectedValue);

    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/OnChangeTransactionTrmCategoryType",
        data: "{TrxID:'" + selectedValue + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxName: '0', TrxStatus: '0'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultCategoryType = "";

            cmbCategoryType.empty();
            cmbCategoryType.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {
                if (json[i].SubCategory1ID == Id)
                    resultCategoryType = '<option selected value="' + json[i].SubCategory1ID + '">' + json[i].SubName + '</option>';
                else
                    resultCategoryType = '<option value="' + json[i].SubCategory1ID + '">' + json[i].SubName + '</option>';
                cmbCategoryType.append(resultCategoryType);
            }

            getWS_cmbCategoryTypeById(subId);
            
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
function cmbCategoryChange() {


    var JenisKondisi = "AllWhereData";
    var cmbCategoryType = $('#cmbCategoryType');
    var selectedText = $("#cmbCategory").find("option:selected").text();
    var selectedValue = $("#cmbCategory").val();
    $("#ContentPlaceHolder1_Hd_CmbCategory").val(selectedValue);

    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/OnChangeTransactionTrmCategoryType",
        data: "{TrxID:'" + selectedValue + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxName: '0', TrxStatus: '0'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultCategoryType = "";

            cmbCategoryType.empty();
            cmbCategoryType.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {
                resultCategoryType = '<option value="' + json[i].SubCategory1ID + '">' + json[i].SubName + '</option>';
                cmbCategoryType.append(resultCategoryType);
            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
function cmbTypeChange() {
    var JenisKondisi = "AllWhereData";
    var cmbCategoryTopic = $('#cmbCategoryTopic');
    var selectedText = $("#cmbCategory").find("option:selected").text();
    var selectedValue = $("#cmbCategory").val();
    $("#ContentPlaceHolder1_Hd_CmbCategory").val(selectedValue);

    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/OnChangeTransactionTrmCategoryType",
        data: "{TrxID:'" + selectedValue + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxName: '0', TrxStatus: '0'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultCategoryType = "";

            cmbCategoryTopic.empty();
            cmbCategoryTopic.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {
                resultCategoryType = '<option value="' + json[i].SubCategory1ID + '">' + json[i].SubName + '</option>';
                cmbCategoryTopic.append(resultCategoryType);
            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

function cmbTypeChangebyId(Id) {
    var JenisKondisi = "AllWhereData";
    var cmbCategoryTopic = $('#cmbCategoryTopic');
    var selectedText = $("#cmbCategory").find("option:selected").text();
    var selectedValue = $("#cmbCategory").val();
    $("#ContentPlaceHolder1_Hd_CmbCategory").val(selectedValue);

    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/OnChangeTransactionTrmCategoryType",
        data: "{TrxID:'" + selectedValue + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxName: '0', TrxStatus: '0'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultCategoryType = "";

            cmbCategoryTopic.empty();
            cmbCategoryTopic.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {
                if (json[i].SubCategory1ID == Id)
                    resultCategoryType = '<option selected value="' + json[i].SubCategory1ID + '">' + json[i].SubName + '</option>';
                else
                    resultCategoryType = '<option value="' + json[i].SubCategory1ID + '">' + json[i].SubName + '</option>';

                cmbCategoryTopic.append(resultCategoryType);
            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
function getWS_cmbCategoryType(value) {
    var selectedText = $("#cmbCategoryType").find("option:selected").text();
    var selectedValue = $("#cmbCategoryType").val();
    
    console.log("Selected Text: " + selectedText + " Value: " + selectedValue);

    var cmbCategoryTopic = $('#cmbCategoryTopic');
   

    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrxTransactionTicket",
        data: "{TrxID:'" + selectedValue + "', TrxSearching:'UideskIndonesia', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'UIDESK309'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultCategoryType = "";

            cmbCategoryTopic.empty();
            cmbCategoryTopic.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {
                resultCategoryType = '<option value="' + json[i].SubCategory2ID + '">' + json[i].SubName + '</option>';
                cmbCategoryTopic.append(resultCategoryType);
            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
    //alert(selectedValue)
    //alert($("#ContentPlaceHolder1_Hd_CmbCategoryDetail").val())
}

async function getWS_cmbCategoryTypeById(value) {
    var selectedText = $("#cmbCategoryType").find("option:selected").text();
    var selectedValue = $("#cmbCategoryType").val();

    console.log("Selected Text: " + selectedText + " Value: " + selectedValue);

    var cmbCategoryTopic = $('#cmbCategoryTopic');


    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrxTransactionTicket",
        data: "{TrxID:'" + selectedValue + "', TrxSearching:'UideskIndonesia', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'UIDESK309'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultCategoryType = "";

            cmbCategoryTopic.empty();
            cmbCategoryTopic.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {

                if (value == json[i].SubCategory2ID)
                    resultCategoryType = '<option selected value="' + json[i].SubCategory2ID + '">' + json[i].SubName + '</option>';
                else
                    resultCategoryType = '<option value="' + json[i].SubCategory2ID + '">' + json[i].SubName + '</option>';
                cmbCategoryTopic.append(resultCategoryType);
            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
    //alert(selectedValue)
    //alert($("#ContentPlaceHolder1_Hd_CmbCategoryDetail").val())
}
function getWS_cmbCategoryTopic(value) {
    var selectedText = $("#cmbCategoryTopic").find("option:selected").text();
    var selectedValue = $("#cmbCategoryTopic").val();
    console.log("Selected Text: " + selectedText + " Value: " + selectedValue);
    $("#ContentPlaceHolder1_Hd_CmbCategoryTopic").val(selectedValue)
    //alert(selectedValue)
    //alert($("#ContentPlaceHolder1_Hd_CmbCategoryDetail").val())
}
function getWS_Status(value) {
    var selectedText = $("#cmbStatus").find("option:selected").text();
    var selectedValue = $("#cmbStatus").val();
    console.log("Selected Text: " + selectedText + " Value: " + selectedValue);
    $("#ContentPlaceHolder1_Hd_Status").val(selectedValue)
    //alert(selectedValue)
    //alert($("#ContentPlaceHolder1_Hd_CmbCategoryDetail").val())
}
function showAdd() {
    $("#ModalChannel").modal('show');
    $("#Simpan").css("display", "block");
    $("#Update").css("display", "none");
    $("#TxtCategoryTypeName").val("");
    $("#cmbCategory").val("")
    $("#cmbCategoryType").val("");
    $("#cmbStatus").val("");
}
function showUpdate(TrxID) {
    $("#modal-center").modal('show');

    
     $.ajax({
         type: "POST",
        
         url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
         data: "{TrxID:'"+TrxID+"', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'SMS_Edit'}",
         contentType: "application/json; charset=utf-8",
         dataType: "json",
         success: function (data) {
             var json = JSON.parse(data.d);
            
          

          
           
             $('#IdData').val(TrxID);
             $('#cusTomerPhone').val(json[0].phonenumber);
             $("#Message").val(json[0].message);
             $("#flag").val(json[0].flag_description);
             $("#status").val(json[0].sts_description);
             $("#CampaintName").val(json[0].campaintName);

             

         },
         error: function (xmlHttpRequest, textStatus, errorThrown) {
             console.log(xmlHttpRequest.responseText);
             console.log(textStatus);
             console.log(errorThrown);
         }
     })



   

    
        
      


   //TrmSelectCategoryDetail($("#ContentPlaceHolder1_TrxID").val())
}

function showdelete(TrxID) {

   
    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

             //   var form_data = JSON.stringify({ ID: ID, TrxCategoryID: TrxCmbCategory, TrxSubCategory1ID: TrxCmbCategoryType, TrxSubCategory2ID: TrxCmbCategoryTopic, TrxName: TrxName, TrxStatus: TrxCmbStatus, TrxUserName: $("#hd_sessionLogin").val() });
                $.ajax({
                    type: "POST",
                    //url: "WebServiceGetDataMaster.asmx/TableTransactionTrmCategoryDetail_2_1",
                    //data: "{TrxID:'-', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxName: '-', TrxStatus: '-'}",
                    url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                    data: "{TrxID:'" + TrxID + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'DeleteSms'}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function (data) {
                        var json = JSON.parse(data.d);

                        window.location.href = "UploadSmsBlast.aspx";



                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    }
                })


            }
        });
     


   //TrmSelectCategoryDetail($("#ContentPlaceHolder1_TrxID").val())
}
function ActionSimpan() {

   
  
    var ID = $('#IdData').val();;
    var Phone = $('#cusTomerPhone').val();
   
    if (Phone == '') {
        swal("Phone is empty")
        return false;
    }
    
   
    
    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

                $.ajax({
                    type: "POST",
                    url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                    data: "{TrxID:'" + ID + "', TrxUserName: '" + Phone + "', TrxAction: 'UpdateSms'}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function () {
                       
                        $("#modal-center").modal('hide');
                        window.location.href = "UploadSmsBlast.aspx";
                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    },
                    complete: function () {

                    }
                });

            }
        });
}

function generateRandomAlphaNumeric(length) {
    var result = '';
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}
function convertDateTimeToCron(datetimeStr) {

    var dateTime = new Date(datetimeStr);

    // Extract date components
    var year = dateTime.getFullYear();
    var month = dateTime.getMonth() + 1; // Month is zero-based, so add 1
    var day = dateTime.getDate();
    var hour = dateTime.getHours();
    var minute = dateTime.getMinutes();

    // Construct cron expression
    var cronExpression = `0 ${minute} ${hour} ${day} ${month} ? ${year}`;

    return cronExpression;
}

function ActionSetting() {

    var nameScheduler = $('#nameScheduler').val()+generateRandomAlphaNumeric(5);
    var DateScheduler = $('#Scheduler').val();;
    

    $.each(IdGlb, function (index, item) {


        $.ajax({
            type: "POST",
            url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
            data: "{TrxID:'" + item + "', TrxUserName: '" + nameScheduler + "', TrxAction: 'UpdateScheduler'}",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function () {


            },
            error: function (xmlHttpRequest, textStatus, errorThrown) {
                console.log(xmlHttpRequest.responseText);
                console.log(textStatus);
                console.log(errorThrown);
            },
            complete: function () {
                        //var message = $("#txtMessage").val();
                //var cronExpression = $("#txtCronExpression").val();
                //var datetimeStr = '2024-07-12 00:02:07';
                var cronExpression = convertDateTimeToCron(DateScheduler);
                $.ajax({
                    type: "POST",
                    url: "ScheduleService.asmx/ScheduleNewJob",
                    data: "{message:'"+ nameScheduler+"', cronExpression: '" + cronExpression +"'}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",

                    //            DateTime: 2024 - 07 - 12 03: 15: 00
                    //Cron Expression: 15 3 12 7 4
                    success: function (data) {
                        //var json = JSON.parse(data.d);


                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    },
                    complete: function () {
                        $("#modal-name").modal('hide');
                        window.location.href = "UploadSmsBlast.aspx";
                    }
                })

                //$("#modal-name").modal('hide');
                //window.location.href = "UploadSmsBlast.aspx";
            }
        });

    });


}
function ActionCampaint() {
    
    var ID = $('#IdData').val();;
    var Campaint = $('#Campaint').val();

    
    
    $.each(IdGlb, function (index, item) {

     
        $.ajax({
            type: "POST",
            url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
            data: "{TrxID:'" + item + "', TrxUserName: '" + Campaint + "', TrxAction: 'UpdateCampaint'}",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function () {

               
            },
            error: function (xmlHttpRequest, textStatus, errorThrown) {
                console.log(xmlHttpRequest.responseText);
                console.log(textStatus);
                console.log(errorThrown);
            },
            complete: function () {
                $("#modal-name").modal('hide');
                window.location.href = "UploadSmsBlast.aspx";
            }
        });
       
    });

    
   
   
   
 

               

        
}

function isNumberKey(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode
    if (charCode > 31 && (charCode < 48 || charCode > 57))
        return false;
    return true;
}
function ActionUpdate() {
    var ID = $('#TxtCategoryTypeName').val() ;
    var TrxName = $('#TxtCategoryTypeName').val();
    var TrxCmbCategory = $("#cmbCategory").val();
    var TrxCmbCategoryType = $("#cmbCategoryType").val();
    var TrxCmbCategoryTopic = $("#cmbCategoryTopic").val();
    var TrxCmbStatus = $("#cmbStatus").val();

    if (TrxCmbCategory == '') {
        swal("Type is empty")
        return false;
    }
    if (TrxCmbCategoryType == '') {
        swal("Category is empty")
        return false;
    }
    if (TrxCmbCategoryTopic == '') {
        swal("Category is empty")
        return false;
    }

    if (TrxName == '') {
        swal("Topic is empty")
        return false;
    }

    if (TrxCmbStatus == '') {
        swal("Status is empty")
        return false;
    }
    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

                var form_data = JSON.stringify({ ID: $("#ContentPlaceHolder1_TrxID").val(), TrxCategoryID: TrxCmbCategory, TrxSubCategory1ID: TrxCmbCategoryType, TrxSubCategory2ID: TrxCmbCategoryTopic, TrxName: TrxName, TrxStatus: TrxCmbStatus, TrxUserName: $("#hd_sessionLogin").val() });
                $.ajax({
                    url: "WebServiceGetDataMaster.asmx/InsertTransactionTrmCategoryDetail_2_1",
                    method: "POST",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    //data: "{ TrxUsername: '" + TrxUsername + "', TrxCustomerID: '" + TrxCustomerID + "',TxtThreadID: '" + TxtThreadID + "',TxtAccount: '" + TxtAccount + "',TrxPelapor: '" + TrxPelapor + "',TrxPelaporEmail: '" + TrxPelaporEmail + "',TrxPelaporPhone: '" + TrxPelaporPhone + "',TrxPelaporAddress: '" + encodeData(TrxPelaporAddress) + "',TrxKejadian: '" + TrxKejadian + "',TrxPenyebab: '" + TrxPenyebab + "',TrxPenerimaPengaduan: '" + TrxPenerimaPengaduan + "',TrxStatusPelapor: '" + TrxStatusPelapor + "',TrxSkalaPrioritas: '" + TrxSkalaPrioritas + "',TrxJenisNasabah: '" + TrxJenisNasabah + "',TrxNomorRekening: '" + TrxNomorRekening + "',TrxSumberInformasi: '" + TrxSumberInformasi + "',TrxCategory: '" + TrxCategory + "',TrxLevel1: '" + TrxLevel1 + "',TrxLevel2: '" + TrxLevel2 + "',TrxLevel3: '" + TrxLevel3 + "',TrxComplaint: '" + encodeData(TrxComplaint) + "',TrxResponse: '" + encodeData(TrxResponse) + "',TrxChannel: '" + TrxChannel + "',TrxStatus: '" + TrxStatus + "',TrxEskalasi: '" + TrxEskalasi + "',TrxSLA: '" + TrxSLA + "',TrxExtendCategory: '" + TrxExtendCategory + "',TrxLayer: '" + TrxLayer + "',TrxThreadID:'" + TxtThreadID + "', TrxGenesysID:'" + TrxGenesysID + "', TxtContactID:'" + TxtContactID + "'}",
                    data: form_data,
                    success: function () {
                        console.log(form_data)
                        $("#ModalChannel").modal('hide');
                        window.location.href = "TrmCategoryDetail_2_1.aspx";
                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    },
                    complete: function () {

                    }
                });

            }
        });
}
function AutoValidasiSuccess(TrxCreatedby, Message) {
    $.toast({
        heading: '<b>Hi agent ' + TrxCreatedby + '</b>',
        text: '' + Message + '',
        position: 'top-right',
        loaderBg: '#ff6849',
        icon: 'success',
        hideAfter: 3500,
        stack: 6
    });
    //return false
}// JavaScript source code
