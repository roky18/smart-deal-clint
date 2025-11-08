import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = use(AuthContext);
  const [bids, setBids] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/bids?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
          setBids(data);
        });
    }
  }, [user?.email]);

  const handleDeleteBid = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount)
              Swal.fire({
                title: "Deleted!",
                text: "Your Bid has been deleted.",
                icon: "success",
              });
          });
        const remainingBid = bids.filter((bid) => bid._id !== _id);
        setBids(remainingBid);
      }
    });
  };
  return (
    <div className="max-w-[1400px] mx-auto flex justify-center">
      <h3 className="text-3xl font-bold text-pink-600 ">
        MY Bids <span className="text-purple-600">{bids.length}</span>
      </h3>
      <div>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>#.</th>
                <th>Product</th>
                <th>Buyer Name</th>
                <th>Bids Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bids.map((bid, index) => (
                <tr key={bid._id}>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {bid.buyer_name}
                    <br />
                    <span className="text-gray-400">{bid.buyer_email}</span>
                  </td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <div>{bid.status}</div>
                  </th>
                  <th>
                    <button
                      onClick={() => handleDeleteBid(bid._id)}
                      className="btn btn-outline btn-xs"
                    >
                      Remove BID
                    </button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyBids;
