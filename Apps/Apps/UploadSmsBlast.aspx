<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/apps/Uidesk.Master" CodeBehind="UploadSmsBlast.aspx.vb" Inherits="ICC.UploadSmsBlast" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <link rel="stylesheet" href="css/vendors_css.css">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/skin_color.css">
    <script src="js/jquery-1.9.1.min.js"></script>
    <script src="js/sweetalert.min.js"></script>
    <script src="js/UploadSmsBlast.js"></script>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">
    <asp:HiddenField ID="TrxID" runat="server" />
    <asp:HiddenField ID="Hd_CmbCategory" runat="server" />
    <asp:HiddenField ID="Hd_CmbCategoryType" runat="server" />
    <asp:HiddenField ID="Hd_CmbCategoryTopic" runat="server" />
    <asp:HiddenField ID="Hd_Status" runat="server" />

    <section class="content">
        <div class="row">
            <div class="col-12">
                <div class="box">
                    <div class="box-header with-border">
                        <h4 class="box-title">Sms Blast</h4>
                        <br />
                        <div class="">
                            <div class="row">
                                <div class="col-md-2">
                                    <div class="custom-file">
                                        <input type="file" class="custom-file-input" id="excel-file" accept=".xlsx, .xls">
                                        <label class="custom-file-label" for="excel-file">Choose file Excel</label>

                                    </div>

                                </div>
                                <button id="btnUploadExcel" class="btn btn-success fa fa-upload" style="height: 37px;">Upload </button>

                                <div class="col-md-12 text-right">

                                    <a href="../FileBlast/sampeNewSmsBlast.xlsx" class="download-link btn btn-primary ml-2 fa fa-file-excel ">Download Template</a>
                                </div>

                            </div>

                            <div class="row">
                                <div class="col-md-2">
                                    <label for="filterDropdown">Choose Category</label>
                                    <select id="filterDropdown" class="form-control">
                                        <option value="All">All</option>
                                        <option value="Flag">Flag</option>
                                        <option selected value="Status">Status</option>
                                        <option value="CampaintName">Campaint Name</option>
                                    </select>
                                </div>
                                <div class="col-md-2" id="divValues">
                                    <label for="filterDropdown">Value</label>
                                    <select id="filterValue" class="form-control">
                                    </select>
                                </div>

                            </div>
                        </div>
                        <div>
                        </div>





                    </div>
                    <div class="box-body">
                        <table id="TrmCategoryDetail" class="table mt-0 table-hover no-wrap table-borderless" style="width: 100%; overflow-x: scroll; overflow: scroll;">
                            <thead>
                                <tr>

                                    <th>
                                        <button style="border: none; background: transparent; font-size: 14px;" id="MyTableCheckAllButton">
                                            <i class="far fa-square"></i>
                                        </button>
                                    </th>

                                    <th>ID Upload</th>
                                    <th style="width: 200px;">Phone Number </th>
                                    <th style="width: 800px;">Message </th>
                                    <th>Flag</th>
                                    <th>Status</th>
                                    <th>Campaint Name</th>
                                    <th style="width: 200px;">Date Create</th>
                                    <th style="width: 50px;">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                            </tbody>
                        </table>
                        <div class="col-xl-12">

                            <div class="row">
                                <button id="btnApprove" style="margin-right: 2%;" class="btn  btn-success float-left">Approve </button>
                                <button id="btnDelete" style="margin-right: 70%;" class="btn  btn-danger float-right">Delete</button>

                                 <button id="btnCampaint" style="margin-right: 2%;" class="btn  btn-info float-right">Update Campaint</button>
                                 <button id="btnScheduleJob" style="margin-right: 5%;" class="btn  btn-secondary float-right">Seeing Schedule</button>

                            </div>



                        </div>
                    </div>
                </div>
            </div>
        </div>


    </section>
    <style>
        /* Styling untuk input file */
        .custom-file-input {
            display: inline-block;
            width: 200px;
            padding: 8px;
            background-color: #f0f0f0;
            color: #333333;
            border: 1px solid #cccccc;
            border-radius: 5px;
            cursor: pointer;
            text-align: center;
            overflow: hidden;
            white-space: nowrap;
        }

            .custom-file-input:hover {
                background-color: #e0e0e0;
            }

            .custom-file-input input[type="file"] {
                position: absolute;
                font-size: 100px;
                right: 0;
                top: 0;
                opacity: 0;
                cursor: pointer;
            }
    </style>


    <!-- /.modal -->
    <div class="modal center-modal fade" id="modal-center" tabindex="-1" data-keyboard="false" data-backdrop="static">
        <div class="modal-dialog">
            <div class="modal-content" style="width: 1100px; height: 720px; margin-left: -300px;">
                <div class="modal-header">
                    <h5 class="modal-title">Edit SMS Blast</h5>
                    <button type="button" class="close" data-dismiss="modal">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="scrollable ps-container ps-theme-default ps-active-y" style="position: fixed; height: 570px; width: 1070px;">

                        <div class="row">

                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Phone number</label>
                                    <input type="text" class="form-control"  id="cusTomerPhone" placeholder="Phone number" onkeypress="return isNumberKey(event)">
                                    <input type="hidden" class="form-control"  id="IdData" >
                                </div>
                            </div>

                             <div class="col-md-12">
                                <div class="form-group">
                                    <label>Flag</label>
                                     <input type="text" class="form-control"  readonly id="flag" placeholder="Phone number">
                                </div>
                            </div>
                              <div class="col-md-12">
                                <div class="form-group">
                                    <label>status</label>
                                     <input type="text" class="form-control" readonly id="status" placeholder="Phone number">
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Message</label>
                                    <textarea  class="form-control" id="Message" placeholder="Message">
    
                                    </textarea>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Campaint Name</label>
                                    <input type="text" aria-multiline="true"  class="form-control" id="CampaintName" placeholder="Message">
                                </div>
                            </div>


                        </div>

                    </div>
                </div>
                <div class="modal-footer modal-footer-uniform">
                    <button type="button" class="btn btn-rounded btn-danger" data-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionSimpan()" id="SaveCustomer">Update</button>
                </div>
            </div>
        </div>
    </div>


   <div class="modal center-modal fade" id="modal-name" tabindex="-1" data-keyboard="false" data-backdrop="static">
        <div class="modal-dialog">
            <div class="modal-content" >
                <div class="modal-header">
                    <h5 class="modal-title">Edit Campaint</h5>
                    <button type="button" class="close" data-dismiss="modal">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="scrollable ps-container ps-theme-default ps-active-y" >

                        <div class="row">
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Campaint Name</label>
                                    <input type="text" aria-multiline="true"  class="form-control" id="Campaint" placeholder="Message">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer modal-footer-uniform">
                    <button type="button" class="btn btn-rounded btn-danger" data-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionCampaint()" id="Save">Update</button>
                </div>
            </div>
        </div>
    </div>
     <div class="modal center-modal fade" id="modal-scheduler" tabindex="-1" data-keyboard="false" data-backdrop="static">
        <div class="modal-dialog">
            <div class="modal-content" >
                <div class="modal-header">
                    <h5 class="modal-title">Seting Scheduler</h5>
                    <button type="button" class="close" data-dismiss="modal">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="scrollable ps-container ps-theme-default ps-active-y" >

                        <div class="row">
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Name Scheduler</label>
                                    <input type="text" aria-multiline="true"  class="form-control" id="nameScheduler" placeholder="Message">
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Setting Date Scheduler</label>
                                    <input type="datetime-local" aria-multiline="true"  class="form-control" id="Scheduler" placeholder="Message">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer modal-footer-uniform">
                    <button type="button" class="btn btn-rounded btn-danger" data-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionSetting()" id="Save1">Setting</button>
                </div>
            </div>
        </div>
    </div>
</asp:Content>

