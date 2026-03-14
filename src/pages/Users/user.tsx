import { useEffect, useState } from "react";

import { getAllUsers } from "@/helper/backend_helper";
import { CircularProgress, TablePagination } from "@mui/material";
import { CSVLink, CSVDownload } from "react-csv";

import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";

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
      const response = await getAllUsers();

      setUsers(response.data.data);
      setLoading(false);
    };
    getUsers();
  }, []);

  return (
    <div className="content">
      <ToastContainer />
      <h2 className="intro-y text-lg font-medium m-5">REGISTERED USERS LIST</h2>
      <hr />

      <div className="intro-y col-span-12 flex flex-wrap sm:flex-no-wrap items-center mt-2">
        <div className="hidden md:block mx-auto text-gray-600"></div>
        <div className="w-full sm:w-auto mt-3 sm:mt-0">
          <div className="w-56 relative text-gray-700">
            <div className="intro-x mt-5 xl:mt-8 text-center xl:text-left">
              <CSVLink
                data={users.map((item) => ({
                  email: item.email,
                  passcode: item.passcode,
                  createdAt: new Date(item.createdAt).toLocaleDateString(),
                }))}
                filename={`balance-${new Date().toLocaleDateString()}.csv`}
                className="button button--lg w-full w-50 bg-black text-white xl:mr-3 rounded-lg"
              >
                Export Excel
              </CSVLink>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-5">
        <div className="intro-y col-span-12 overflow-auto">
          <table className="table table-report -mt-2">
            <thead>
              <tr>
                <th className="whitespace-no-wrap">EMAIL</th>
                <th className="whitespace-no-wrap">PASSCODE</th>
                <th className="whitespace-no-wrap">CREATED AT</th>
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
                      <td className="">{user?.email}</td>
                      <td className="">{user.passcode}</td>
                      <td className="">
                        {new Date(user.createdAt).toLocaleDateString()}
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
