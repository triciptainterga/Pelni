let myTable;
let IdGlb = [];




$(document).ready(function () {
    var myTable = $('#TaskboardTicket').DataTable();


    myTable.clear().draw();

    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'', TrxUserName: '', TrxAction: 'Schedule'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {

            var json = JSON.parse(data.d);
            var i = "";
            for (i = 0; i < json.length; i++) {

                var d = new Date(json[i].CreatedAt);
                var milisegundos = parseInt(json[i].CreatedAt.replace("/Date(", "").replace(")/", ""));
                var newDate = new Date(milisegundos).toLocaleDateString("en-UE");
                var newTime = new Date(milisegundos).toLocaleTimeString("en-UE");
                var ConverTanggal = newDate + ' ' + newTime
                const datetimeInstances = json[i].DateSchedule;


                var urlClick = "<td> <a  href='#' onclick=deletedata('" + json[i].Id + "') > <i class='fa fa-trash text-danger'></i></a > "
                    + "&nbsp;" + "<a  href='#' onclick=edit('" + json[i].id + "','" + json[i].status + "') > <i class='fa fa-edit text-primary'></i></a ></td >"

                if (json[i].IsActive == "1") {
                    var TrxParam = "<span class='badge badge-pill badge-success' style='width: 100px;'>Active</span>"

                } else {
                    var TrxParam = "<span class='badge badge-pill badge-danger' style='width: 100px;'>Non Active</span>"
                }

                myTable.row.add([json[i].Id, json[i].JobName, json[i].CronExpression, TrxParam, ConverTanggal, datetimeInstances, json[i].TimeExecute, urlClick]).draw(false);
            }
        },
        error: function (xhr, status, error) {
            console.error('Error fetching job status:', error);
            $('#jobStatus').text('Error fetching job status.');
        }
    });
});
function deletedata(TrxID) {

    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true
    })
        .then((willDelete) => {
            if (willDelete) {

                $.blockUI();
                //e.preventDefault();



                $.ajax({
                    type: "POST",
                    url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                    data: "{TrxID:'" + TrxID + "', TrxUserName: '', TrxAction: 'DeleteSchedule'}",
                    //data: JSON.stringify(jsonData),
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function (data) {
                        // var json = JSON.parse(data.d);

                        window.location.href = window.location.href;
                        $.unblockUI();

                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                        $.unblockUI();
                    }
                })


            }
        });
}

function convertCronToDate(cronExpression) {
    const cronParts = cronExpression.split(' ');

    // Extract components
    const dayOfMonth = cronParts[3];
    const month = cronParts[4];
    const year = cronParts[6];
    const hour = cronParts[2];
    const minute = cronParts[1];
    const second = cronParts[0] || '0'; // Default to '0' seconds if not specified

    // Return formatted datetime string
    return `${dayOfMonth}/${month}/${year} ${hour}:${minute}:${second}`;
}
    //










