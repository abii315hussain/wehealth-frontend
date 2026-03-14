import { useEffect, useState } from "react";
import user from "@/assets/icons/user.svg";
import contact from "@/assets/icons/contact.svg";
import poll from "@/assets/icons/poll.svg";
import { CircularProgress } from "@mui/material";
import { getAllOutcomes } from "@/helper/backend_helper";
import { Link } from "react-router-dom";

interface data {
  
  outcomes: number;
}
const Dashboard = () => {
  const [data, setData] = useState<data>({
    outcomes: 0,
  });
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const response = await getAllOutcomes();

      setData({
        ...data,
        outcomes: response.data.data.length,
      
      });
      setLoading(false);
    };
    getData();
  }, []);
  return (
    <div className="content ">
      <div className="top-bar">
        <div className="intro-x breadcrumb mr-auto hidden sm:flex">
          <i data-feather="chevron-right" className="breadcrumb__icon"></i>
          <a href="" className="breadcrumb--active">
            Dashboard
          </a>
        </div>
      </div>

      <div className="col-span-12 xxl:col-span-9 grid grid-cols-12 gap-6">
        <div className="col-span-12 mt-8">
          <div className="grid grid-cols-12 gap-6 mt-5">
            <div className="col-span-12 sm:col-span-6 xl:col-span-4 intro-y m-3">
              <Link to="/users">
                <div className="report-box zoom-in">
                  <div className="box p-5">
                    <div className="flex">
                      <i
                        data-feather="shopping-cart"
                        className="report-box__icon text-theme-10"
                      ></i>
                      <div className="">
                        <div className="text-base text-gray-600 mt-1">
                          Outcomes
                        </div>
                        <div className="text-3xl font-bold leading-8">
                          <Count loading={loading} count={data.outcomes} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end ">
                      <div className="bg-blue-100 p-10 rounded-lg">
                        <img
                          src="https://admin.referease.co.uk/icons/sidebar/user.svg"
                          width={50}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* <div className="col-span-12 sm:col-span-6 xl:col-span-4 intro-y m-3">
              <Link to="/apps">
                <div className="report-box zoom-in">
                  <div className="box p-5">
                    <div className="flex">
                      <i
                        data-feather="shopping-cart"
                        className="report-box__icon text-theme-10"
                      ></i>
                      <div className="">
                        <div className="text-base text-gray-600 mt-1">
                          Blocked Apps
                        </div>
                        <div className="text-3xl font-bold leading-8">
                          <Count loading={loading} count={data.apps} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end ">
                      <div className="bg-red-100 p-10 rounded-lg">
                        <img
                          src="https://admin.referease.co.uk/icons/sidebar/poll.svg"
                          width={50}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div> */}

            {/* <div className="col-span-12 sm:col-span-6 xl:col-span-4 intro-y m-3">
              <Link to="/categories">
                <div className="report-box zoom-in">
                  <div className="box p-5">
                    <div className="flex">
                      <i
                        data-feather="shopping-cart"
                        className="report-box__icon text-theme-10"
                      ></i>
                      <div className="">
                        <div className="text-base text-gray-600 mt-1">
                          Blocked Categories
                        </div>
                        <div className="text-3xl font-bold leading-8">
                          <Count loading={loading} count={data.categories} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end ">
                      <div className="bg-red-100 p-10 rounded-lg">
                        <img
                          src="https://admin.referease.co.uk/icons/sidebar/poll.svg"
                          width={50}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-span-12 sm:col-span-6 xl:col-span-4 intro-y m-3">
              <Link to="/websites">
                <div className="report-box zoom-in">
                  <div className="box p-5">
                    <div className="flex">
                      <i
                        data-feather="shopping-cart"
                        className="report-box__icon text-theme-10"
                      ></i>
                      <div className="">
                        <div className="text-base text-gray-600 mt-1">
                          Blocked Websites
                        </div>
                        <div className="text-3xl font-bold leading-8">
                          <Count loading={loading} count={data.websites} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end ">
                      <div className="bg-red-100 p-10 rounded-lg">
                        <img
                          src="https://admin.referease.co.uk/icons/sidebar/poll.svg"
                          width={50}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

type Props = {
  loading: boolean;
  count: any;
};

const Count: React.FC<Props> = ({ loading, count }) => {
  return loading ? <CircularProgress size="1em" color="inherit" /> : count;
};
