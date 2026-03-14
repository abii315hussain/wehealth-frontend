import { useEffect, useState } from "react";

import noImage from "@/assets/images/no-image.png";
import { getAllData, deleteApp, createApp } from "@/helper/backend_helper";
import { CircularProgress, TablePagination } from "@mui/material";
import { config } from "@/components/config";
import { FiEdit, FiDelete, FiArrowLeft, FiPlus } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
import Swal from "sweetalert2";

type Props = {};

const User = (props: Props) => {
  const navigate = useNavigate();

  const [users, setUsers] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [loading, setLoading] = useState(false);

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      const response = await getAllData();

      setUsers(response.data.data.apps);
      setLoading(false);
    };
    getUsers();
  }, []);

  const handleDelete = async (userId: string) => {
    const headers = {
      headers: {
        "content-type": "application/json",
      },
    };
    try {
      confirmAlert({
        title: "Confirm to remove",
        message: "Are you sure to do this.",
        buttons: [
          {
            label: "Yes",
            onClick: async () => {
              await deleteApp({ id: userId }, headers);
              const restUsers = users.filter((obj) => obj._id !== userId);

              setUsers([...restUsers]);
              toast.success("App Removed Succesfully", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
              });
            },
          },
          {
            label: "No",
            onClick: () => {},
          },
        ],
      });
    } catch (error: unknown) {
      setLoading(false);
      if (error instanceof Error) {
        toast.error(error.message, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
      }
    }
  };

  const handleAddApp = async () => {
    const result = await Swal.fire({
      title: "Enter a valid Play Store app URL",
      input: "text",
      inputAttributes: {
        autocapitalize: "off",
      },
      showCancelButton: true,
      confirmButtonText: "Save",
      showLoaderOnConfirm: true,
      preConfirm: async (url) => {
        const urlRegex =
          /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)([\w.,@?^=%&:/~+#-]*[\w@?^=%&/~+#-])?$/;

        if (!url.match(urlRegex)) {
          return Swal.showValidationMessage(
            "Please enter a valid Play Store app URL"
          );
        }

        const urlParams = new URL(url);
        const packageName = urlParams.searchParams.get("id");

        if (!packageName) {
          return Swal.showValidationMessage(
            "Please enter valid Play Store app URL"
          );
        }
        try {
          const headers = {
            headers: {
              "content-type": "application/json",
            },
          };

          const response = await createApp(
            {
              packageName,
            },
            headers
          );
          return response;
        } catch (error) {
          Swal.showValidationMessage(error.response.data.errors[0].detail);
        }
      },
      allowOutsideClick: () => !Swal.isLoading(),
    });

    if (result.isConfirmed) {
      if (result.isConfirmed) {
        await toast.success("App Blocked Successfully");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    }
  };

  return (
    <div className="content">
      <ToastContainer />
      <h2 className="intro-y text-lg font-medium m-5">BLOCKED APPS LIST</h2>
      <hr />
      <div className="grid grid-cols-12 gap-6 mt-5">
        <div className="intro-y col-span-12 flex flex-wrap sm:flex-no-wrap items-center mt-2">
          <div className="hidden md:block mx-auto text-gray-600"></div>
          <div className="w-full sm:w-auto mt-3 sm:mt-0">
            <div className="w-56 relative text-gray-700">
              <div className="intro-x mt-5 xl:mt-8 text-center xl:text-left">
                <button
                  className="flex items-center gap-2 button bg-black text-white rounded-lg"
                  onClick={() => handleAddApp()}
                >
                  <FiPlus /> Block New App
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="intro-y col-span-12 overflow-auto">
          <table className="table table-report -mt-2">
            <thead>
              <tr>
                <th className="whitespace-no-wrap">TITLE</th>
                <th className="whitespace-no-wrap">PACKAGE NAME</th>
                <th className="whitespace-no-wrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <div className="flex justify-center">
                  <CircularProgress size="1.5rem" color="primary" />
                </div>
              ) : (
                users
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((user: any, index) => (
                    <tr className="intro-x ">
                      <td className="">{user?.title}</td>
                      <td className="">{user.packageName}</td>

                      <td className="">
                        <div className="flex gap-4">
                          <div
                            onClick={() => handleDelete(user._id)}
                            className="flex items-center text-green-6 gap-2 cursor-pointer"
                          >
                            <FiDelete style={{ color: "red" }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TablePagination
        rowsPerPageOptions={[50, 100, 150]}
        component="div"
        count={users.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </div>
  );
};

export default User;
