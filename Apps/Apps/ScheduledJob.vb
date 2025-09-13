Imports System.Data.SqlClient
Imports System.Threading.Tasks
Imports Quartz

Public Class ScheduledJob
    Implements IJob

    Public Async Function Execute(context As IJobExecutionContext) As Task Implements IJob.Execute


        Try
            Dim SchedulejobMessage As String = context.JobDetail.Key().Name
            'Dim scheduler As IScheduler = StdSchedulerFactory.GetDefaultScheduler()
            'For Each jobKey As JobKey In scheduler.GetJobKeys(GroupMatcher(Of JobKey).AnyGroup())
            '    Dim jobName As String = jobKey.Name
            '    Console.WriteLine("Job Name: " & jobName)
            'Next



            Using conn As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
                conn.Open()

                Using cmd As New SqlCommand("UPDATE_SCHEDULER", conn)
                    cmd.CommandType = CommandType.StoredProcedure
                    cmd.Parameters.AddWithValue("@JobName", SchedulejobMessage)
                    cmd.ExecuteNonQuery()
                End Using

            End Using
        Catch ex As Exception
            ' LogError(HttpContext.Current.Session("UserName"), ex, "")
            WriteLine($"Job execution failed: {ex.Message}")
        Finally
            WriteLine($"Job execution SUCCES")
            ' LogSuccess(HttpContext.Current.Session("UserName"), "")
        End Try

    End Function

    Private Async Function PerformJobAsync(message As String) As Task
        ' Example asynchronous job logic
        WriteLine($"Executing job with message: {message}")

        Dim success As Boolean = False

        Using connection As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
            Try
                connection.Open()

                ' Define SQL update command
                Dim sql As String = "UPDATE UIDESK_SMS_BLAST SET Flag = 1 WHERE status_id=" + message

                ' Create SqlCommand object
                Using command As New SqlCommand(sql, connection)
                    ' Add parameters to SqlCommand


                    ' Execute the update query
                    Dim rowsAffected As Integer = command.ExecuteNonQuery()

                    ' Check if any rows were affected
                    If rowsAffected > 0 Then
                        success = True
                        Console.WriteLine($" updated successfully.")
                    Else
                        Console.WriteLine($"No rows updated for Employee .")
                    End If
                End Using
            Catch ex As Exception
                Console.WriteLine("Error updating employee: " & ex.Message)
            End Try
        End Using



        ' Simulate an asynchronous operation (e.g., wait for 1 second)
        Await Task.Delay(1000)

        ' Example: Update database asynchronously
        ' Await UpdateDatabaseAsync()

        ' Example: Send email asynchronously
        ' Await SendEmailAsync()
    End Function


End Class
