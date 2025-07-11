



"use client";

import React, { Fragment, useState } from "react";
import { Dialog, Popover, Transition } from "@/app/headlessui";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import ButtonClose from "@/shared/ButtonClose/ButtonClose";
import Checkbox from "@/shared/Checkbox/Checkbox";
import Slider from "rc-slider";
import Radio from "@/shared/Radio/Radio";
import {
  ChevronDownIcon,
  AdjustmentsHorizontalIcon,
} from "@heroicons/react/24/outline";
import MySwitch from "@/components/MySwitch";

const DATA_categories = [
  { name: "New Arrivals" },
  { name: "Sale" },
  { name: "Backpacks" },
  { name: "Travel Bags" },
  { name: "Laptop Sleeves" },
  { name: "Organization" },
  { name: "Accessories" },
];

const DATA_colors = [
  { name: "White" },
  { name: "Beige" },
  { name: "Blue" },
  { name: "Black" },
  { name: "Brown" },
  { name: "Green" },
  { name: "Navy" },
];

const DATA_sizes = [
  { name: "XXS" },
  { name: "XS" },
  { name: "S" },
  { name: "M" },
  { name: "L" },
  { name: "XL" },
  { name: "2XL" },
];

const DATA_sortOrderRadios = [
  { name: "Most Popular", id: "Most-Popular" },
  { name: "Best Rating", id: "Best-Rating" },
  { name: "Newest", id: "Newest" },
  { name: "Price Low - High", id: "Price-low-high" },
  { name: "Price High - Low", id: "Price-high-low" },
];

const PRICE_RANGE = [1, 500];

const TabFilters = () => {
  const [isOpenMoreFilter, setIsOpenMoreFilter] = useState(false);
  const [isOnSale, setIsOnSale] = useState(false);
  const [rangePrices, setRangePrices] = useState([100, 500]);
  const [sortOrderStates, setSortOrderStates] = useState<string>("Most-Popular");

  const closeModalMoreFilter = () => setIsOpenMoreFilter(false);
  const openModalMoreFilter = () => setIsOpenMoreFilter(true);

  const renderTabsSortOrder = () => (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-full border transition
              ${open || !!sortOrderStates.length
                ? "border-slate-500 bg-neutral-100 text-neutral-900 dark:bg-neutral-800"
                : "border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:border-neutral-500"}`}
          >
            <span className="mr-2">Sort:</span> {sortOrderStates}
            <ChevronDownIcon className="w-4 h-4 ml-2" />
          </Popover.Button>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <Popover.Panel className="absolute z-50 w-56 px-4 mt-3 right-0 sm:px-0">
              <div className="rounded-2xl shadow-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700">
                <div className="px-3 py-4 space-y-4">
                  {DATA_sortOrderRadios.map((item) => (
                    <Radio
                      key={item.id}
                      id={item.id}
                      name="sortOptions"
                      label={item.name}
                      defaultChecked={sortOrderStates === item.id}
                      onChange={setSortOrderStates}
                    />
                  ))}
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );

  const renderMoreFilterItem = (
    data: { name: string; description?: string; defaultChecked?: boolean }[]
  ) => {
    const list1 = data.slice(0, data.length / 2);
    const list2 = data.slice(data.length / 2);
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">
        {[list1, list2].map((list, i) => (
          <div key={i} className="flex flex-col space-y-2">
            {list.map((item) => (
              <Checkbox
                key={item.name}
                name={item.name}
                label={item.name}
                defaultChecked={!!item.defaultChecked}
              />
            ))}
          </div>
        ))}
      </div>
    );
  };

  const renderTabMobileFilter = () => (
    <div>
      <button
        onClick={openModalMoreFilter}
        className="flex items-center gap-2 px-4 py-2 text-sm border border-neutral-300 bg-white dark:bg-neutral-800 rounded-full hover:border-neutral-500 transition"
      >
        <AdjustmentsHorizontalIcon className="w-5 h-5" />
        <span>Filters</span>
      </button>

      <Transition appear show={isOpenMoreFilter} as={Fragment}>
        <Dialog as="div" className="fixed inset-0 z-50 overflow-y-auto" onClose={closeModalMoreFilter}>
          <div className="min-h-screen text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-40 dark:bg-opacity-60" />
            </Transition.Child>

            <span className="inline-block h-screen align-middle" aria-hidden="true">&#8203;</span>
            <Transition.Child
              className="inline-block w-full max-w-lg align-middle"
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="inline-flex flex-col w-full max-h-[90vh] text-left align-middle bg-white dark:bg-neutral-900 dark:text-neutral-100 rounded-2xl overflow-hidden shadow-xl">
                <div className="relative flex-shrink-0 px-4 py-3 border-b border-neutral-200 dark:border-neutral-700 text-center">
                  <Dialog.Title className="text-lg font-medium text-gray-900 dark:text-white">
                    Filters
                  </Dialog.Title>
                  <span className="absolute left-4 top-3">
                    <ButtonClose onClick={closeModalMoreFilter} />
                  </span>
                </div>

                <div className="flex-grow overflow-y-auto px-4 py-2 divide-y divide-neutral-200 dark:divide-neutral-800 max-h-[70vh]">
                  <div className="py-4">
                    <h3 className="text-sm font-medium">Categories</h3>
                    <div className="mt-3">{renderMoreFilterItem(DATA_categories)}</div>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-medium">Colors</h3>
                    <div className="mt-3">{renderMoreFilterItem(DATA_colors)}</div>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-medium">Sizes</h3>
                    <div className="mt-3">{renderMoreFilterItem(DATA_sizes)}</div>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-medium">Price Range</h3>
                    <div className="mt-4">
                      <Slider
                        range
                        min={PRICE_RANGE[0]}
                        max={PRICE_RANGE[1]}
                        defaultValue={rangePrices}
                        onChange={(val) => setRangePrices(val as number[])}
                        trackStyle={[{ backgroundColor: '#2563eb' }]}
                        handleStyle={[{ borderColor: '#2563eb', backgroundColor: '#fff' }]}
                        railStyle={{ backgroundColor: '#d1d5db' }}
                      />
                      <div className="flex justify-between mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                        <span>${rangePrices[0]}</span>
                        <span>${rangePrices[1]}</span>
                      </div>
                    </div>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-medium">Sort Order</h3>
                    <div className="mt-3 space-y-2">
                      {DATA_sortOrderRadios.map((item) => (
                        <Radio
                          key={item.id}
                          id={item.id}
                          name="mobileSort"
                          label={item.name}
                          defaultChecked={sortOrderStates === item.id}
                          onChange={setSortOrderStates}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-medium">On Sale</h3>
                    <div className="mt-3">
                      <MySwitch
                        label="On sale!"
                        desc="Products currently on sale"
                        enabled={isOnSale}
                        onChange={setIsOnSale}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-shrink-0 flex justify-between border-t dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800">
                  <button
                    onClick={() => {
                      setRangePrices(PRICE_RANGE);
                      setSortOrderStates("Most-Popular");
                      setIsOnSale(false);
                      closeModalMoreFilter();
                    }}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Clear
                  </button>
                  <ButtonPrimary onClick={closeModalMoreFilter} sizeClass="px-4 py-2 sm:px-5">
                    Apply
                  </ButtonPrimary>
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4">
      {/* Desktop View */}
      <div className="hidden lg:flex w-full justify-between mb-4">
        <button
          onClick={openModalMoreFilter}
          className="flex items-center gap-2 px-5 py-2 text-sm font-medium border rounded-full border-neutral-300 bg-white dark:bg-neutral-800 hover:border-neutral-500 transition"
        >
          <AdjustmentsHorizontalIcon className="w-4 h-4" />
          <span>Filters</span>
        </button>
        {renderTabsSortOrder()}
      </div>

      {/* Mobile View */}
      <div className="flex lg:hidden items-center justify-between space-x-2 px-4 py-2">
        {renderTabMobileFilter()}
        {renderTabsSortOrder()}
      </div>
    </div>
  );
};

export default TabFilters;

