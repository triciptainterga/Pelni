<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/apps/Uidesk.Master" CodeBehind="TrmSmsBlast.aspx.vb" Inherits="ICC.TrmSmsBlast" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <script src="js/jquery-1.9.1.min.js"></script>
    <script src="js/sweetalert.min.js"></script>
    <script src="js/TrmSmsBlast.js"></script>

    <style>
        .select-checkbox {
         text-align:center
        }
       
        #MyTableCheckAllButton {
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 17px; /* Adjust font size as needed */
    margin-left:15px;
    width:30px;
    align-content:center
}




#MyTableCheckAllButton:hover {
    color: #007bff; /* Change text color on hover */
}

#MyTableCheckAllButton:focus {
    outline: none; /* Remove default focus outline */
}
    </style>

   
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">
    <div class="row">
        <div class="col-12">
            <div class="box">
                <div class="box-header with-border">
                    <h4 class="box-title">File Upload&nbsp;<i class="fa fa-cogs pull-right" onclick="Filter()" style="cursor: pointer;"></i></h4>
                </div>
                <div class="box-body">
                    <div class="row">
                        <div class="col-md-2" style="margin-top: 8px;">
                            <div class="form-group">
                                <div id="results"></div>
                                <label for="file_default"></label>
                                <a href="../FileBlast/sampeNewSmsBlast.xlsx" class="text-primary"><i class="mdi mdi-cloud-download float-right"></i></a>
                                <label for="file_name"><b></b></label>
                                <div class="tb-height-b60 tb-height-lg-b60"></div>
                                <section class="hk-sec-wrapper">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <div class="custom-file">
                                                <input type="file" name="filesnya" class="custom-file-input" id="filesnya" />
                                                <label class="custom-file-label" for="customFile">Choose file</label>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                        <div class="col-md-2">
                            <div class="form-group">
                                <label>Type</label>
                                <select name="select" id="UploadType" class="form-control" style="height: 34px;" onchange="ChangeType('1')">
                                    <option value="">Select</option>
                                    <option value="0">Realtime</option>
                                    <option value="1">Schedule</option>
                                </select>
                            </div>
                        </div>
                        <div class="col-md-2" id="DivSateSchedule">
                            <div class="form-group">
                                <label>Date Schedule</label>
                                <input class="form-control" type="datetime-local" id="DateSchedule">
                            </div>
                        </div>
                        <div class="col-md-2" style="margin-top: 8px;">
                            <div class="form-group">
                                <br />
                                <a id="btnApprove" style="margin-right: 2%; height: 35px; cursor: pointer;" class="btn btn-primary" onclick="Submit()">Submit </a>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-12">
                            <div class="table-responsive">
                                <table id="TaskboardTicket" class="table mt-0 table-hover no-wrap table-borderless" data-page-size="10">
                                    <thead>
                                        <tr>
                                            <th>
                                              <%--  <i class="fal fa-check-square"></i>--%>
                                                <button style="border: none;background: transparent;"  id="MyTableCheckAllButton">
                                                   Check All <i class="fal fa-check-square"></i>
                                                </button>
                                            </th>
                                            <th>ID</th>
                                            <th>Upload ID</th>
                                            <th>Phone Number</th>
                                            <th style="width: 500px;">Message</th>
                                            <th>Campaign Name</th>
                                            <th>Flag</th>
                                            <th >Status</th>
                                            <th>Date Create</th>
                                            <th>Date Schedule</th>
                                            <th>Date Approve</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                </table>
                              
                            </div>
                        </div>
                    </div>
                </div>
                <div class="box-footer">
                    <div class="row" id="DivButtonAction">
                        <div class="col-md-12">
                            <div class="dropdown text-right">
                                <button class="btn btn-primary btn-outline btn-rounded dropdown-toggle" type="button" data-toggle="dropdown" id="ButtonAction"><i class="fa fa-plus"></i>&nbsp;Action</button>
                                <div class="dropdown-menu">
                                    <a class="dropdown-item" href="#" id="ButtonActionApprove" onclick="ButtonActionApprove('Pending Approved')"><i class="fa fa-check-circle text-success"></i>Approve</a>
                                    <a class="dropdown-item" href="#" onclick="ButtonActionSimpan('Draft')"><i class="fa fa-pencil text-primary"></i>Update Campaign</a>
                                    <a class="dropdown-item" href="#" onclick="ButtonActionCancel()"><i class="fa fa-trash text-danger"></i>Delete</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="modal modal-right fade" id="ModalChannel" tabindex="-1" data-keyboard="false" data-backdrop="static">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Form Data Campaign</h5>
                    <button type="button" class="close" data-dismiss="modal">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-12">
                                <div class="form-group">
                                    <label>Phone number</label>
                                    <input type="text" class="form-control" id="cusTomerPhone" placeholder="Phone number" onkeypress="return isNumberKey(event)">
                                    <input type="hidden" class="form-control" id="IdData">
                                </div>
                            </div>

                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Flag</label>
                                    
                                        <select name="select" id="flag" class="form-control">
                                   
                                    </select>
                                    
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>status</label>
                                   
                                    <select name="select" id="status" class="form-control">
                                   
                                    </select>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Message</label>
                                    <textarea class="form-control" id="Message" placeholder="Message">
    
                                    </textarea>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Campaint Name</label>
                                    <input type="text" aria-multiline="true" class="form-control" id="CampaintName" placeholder="Message">
                                </div>
                            </div>
                    </div>
                </div>
                <div class="modal-footer modal-footer-uniform">
                    <button type="button" class="btn btn-rounded btn-danger" data-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionUpdate()" id="Update">Update</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionDelete()" id="Delete">Delete</button>
                </div>
            </div>
        </div>
    </div>

    <div class="modal modal-right fade" id="ModalAll" tabindex="-1" data-keyboard="false" data-backdrop="static">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Form Data Campaign</h5>
                    <button type="button" class="close" data-dismiss="modal">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group">
                                <label>Campaign Name</label>
                                <input type="text" class="form-control" id="CampaignName" placeholder="Campaign Name">
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group">
                                <label>Message</label>
                                <textarea id="EskalasiResponse" name="EskalasiResponse" class="form-control" rows="6"></textarea>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer modal-footer-uniform">
                    <button type="button" class="btn btn-rounded btn-danger" data-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionUpdateAll()" id="UpdateAll">Update</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionDeleteAll()" id="DeleteAll">Delete</button>
                </div>
            </div>
        </div>
    </div>

    <div class="modal modal-right fade" id="ModalFilter" tabindex="-1" data-keyboard="false" data-backdrop="static">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Form Campaign</h5>
                    <button type="button" class="close" data-dismiss="modal">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group">
                                <label>Campaign Name</label>
                                <select name="select" id="FilterCampaignName" class="form-control">
                                   
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer modal-footer-uniform">
                    <button type="button" class="btn btn-rounded btn-danger" data-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-rounded btn-primary float-right" onclick="ActionSubmitFilter()" id="SubmitFilter">Submit</button>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
