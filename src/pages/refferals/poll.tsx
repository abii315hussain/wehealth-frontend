import { useEffect, useState } from "react";

import noImage from "@/assets/images/no-image.png";
import { getCategories, updateCategory } from "@/helper/backend_helper";
import { CircularProgress, TablePagination } from "@mui/material";
import { config } from "@/components/config";
import { FiEdit, FiDelete, FiArrowLeft, FiEye } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { json2csv } from "json-2-csv";

import { CSVLink, CSVDownload } from "react-csv";
import { ToastContainer, toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

type Props = {};

function applySortFilter(array, query) {
  if (query) {
    return array.filter(
      (_user) => _user.name.toLowerCase().indexOf(query.toLowerCase()) !== -1
    );
  }
  return array;
}

const headers = {
  headers: {
    "content-type": "application/json",
  },
};

const Poll = (props: Props) => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      const response = await getCategories();
      setUsers(response.data.data);
      setLoading(false);
    };
    getUsers();
  }, []);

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

  const handleSuspend = async (id: string) => {
    try {
      confirmAlert({
        title: "Confirm to block",
        message: "Are you sure to do this.",
        buttons: [
          {
            label: "Yes",
            onClick: async () => {
              const data = {
                id,
                isBlocked: true,
              };

              await updateCategory(data, headers);
              const objIndex = users.findIndex((obj) => obj._id == id);
              users[objIndex].isBlocked = true;
              setUsers([...users]);
              toast.success("Category blocked successfully", {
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

  const handleAcitve = async (id: string) => {
    try {
      confirmAlert({
        title: "Confirm to active",
        message: "Are you sure to do this.",
        buttons: [
          {
            label: "Yes",
            onClick: async () => {
              const data = {
                id,
                isBlocked: false,
              };

              await updateCategory(data, headers);
              const objIndex = users.findIndex((obj) => obj._id == id);
              users[objIndex].isBlocked = false;
              setUsers([...users]);
              toast.success("Category active successfully", {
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

  const [searchTerm, setSeacrhTerm] = useState("");

  const filteredUsers = applySortFilter(users, searchTerm);

  return (
    <div className="content">
      <ToastContainer />
      <h2 className="intro-y text-lg font-medium m-5">CATEGORY LIST</h2>
      <hr />
      <div className="grid grid-cols-12 gap-6 mt-5">
        <div className="intro-y col-span-12 flex flex-wrap sm:flex-no-wrap items-center mt-2">
          <div className="hidden md:block mx-auto text-gray-600"></div>

          <div className="w-full sm:w-auto mt-3 sm:mt-0 sm:ml-auto md:ml-0">
            <div className="w-56 relative text-gray-700">
              <input
                onChange={(e) => setSeacrhTerm(e.target.value)}
                type="text"
                className="input w-56 box pr-10 placeholder-theme-13"
                placeholder="Search..."
              />
              <i
                className="w-4 h-4 absolute my-auto inset-y-0 mr-3 right-0"
                data-feather="search"
              ></i>
            </div>
          </div>
        </div>
        <div className="intro-y col-span-12 overflow-auto">
          <table className="table table-report -mt-2">
            <thead>
              <tr>
                <th className="whitespace-no-wrap">TITLE</th>
                <th className="whitespace-no-wrap">ID</th>
                <th className="whitespace-no-wrap">STATUS</th>

                <th className="whitespace-no-wrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <div className="flex justify-center">
                  <CircularProgress size="1.5rem" color="warning" />
                </div>
              ) : (
                filteredUsers
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((refferal: any, index) => (
                    <tr className="intro-x">
                      <td className="">
                        <div className="text-theme-7">{refferal.name}</div>
                      </td>
                      <td className="">
                        <div className="text-theme-7">
                          {refferal.categoryId}
                        </div>
                      </td>

                      <td className="">
                        <div className="flex items-center  text-theme-7">
                          {!refferal.isBlocked ? (
                            "Active"
                          ) : (
                            <div className="bg-red-600 p-1 rounded-lg text-white">
                              Blocked
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="">
                        <div className="flex gap-4">
                          {!refferal.isBlocked ? (
                            <div
                              onClick={() => handleSuspend(refferal._id)}
                              className="flex items-center text-theme-6 gap-2 cursor-pointer"
                            >
                              <FiEdit />
                              Block
                            </div>
                          ) : (
                            <div
                              onClick={() => handleAcitve(refferal._id)}
                              className="flex items-center text-green-6 gap-2 cursor-pointer"
                            >
                              <FiEdit />
                              Active
                            </div>
                          )}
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

export default Poll;
