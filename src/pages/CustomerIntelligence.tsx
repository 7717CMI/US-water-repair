import { useState } from 'react'
import { Download } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { getCustomerIntelligenceData, type CustomerIntelligenceData } from '../utils/customerIntelligenceGenerator'

interface CustomerIntelligenceProps {
  onNavigate: (page: string) => void
}

export function CustomerIntelligence({ onNavigate }: CustomerIntelligenceProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [activeProposition, setActiveProposition] = useState<'standard' | 'advance' | 'premium'>('standard')

  const customerData = getCustomerIntelligenceData()

  // Export to CSV function
  const exportToCSV = () => {
    const headers = getHeadersForProposition(activeProposition)
    const rows = customerData.map(customer => getRowDataForProposition(customer, activeProposition))

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `water_repair_customers_${activeProposition}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getHeadersForProposition = (proposition: string): string[] => {
    const basicHeaders = [
      'S.No.',
      'Company Name',
      'End User Type',
      "Headquarter's Address",
      'Years of Existence',
      'Service Area / Population Served OR Scale of Operations'
    ]

    const contactHeaders = [
      'Name',
      'Decision Role',
      'Email ID',
      'Website',
      'Telephone'
    ]

    if (proposition === 'standard') {
      return [...basicHeaders, ...contactHeaders]
    }

    if (proposition === 'advance') {
      return [
        ...basicHeaders,
        ...contactHeaders,
        'Estimated Annual Procurement Volume'
      ]
    }

    // Premium
    return [
      ...basicHeaders,
      ...contactHeaders,
      'Type of Water Repair Products Required',
      'Primary Use Case',
      'Estimated Annual Replacement Volume',
      'Replacement Cycle',
      'Existing Brands Used',
      'Certifications',
      'Quality Preference',
      'Price Sensitivity',
      'Sustainability Preference',
      'Demand Attractiveness Score (1-5)',
      'Fit for Reader Products (1-5)',
      'Lead Potential (Hot / Warm / Cold)'
    ]
  }

  const getRowDataForProposition = (customer: CustomerIntelligenceData, proposition: string): string[] => {
    const basicData = [
      customer.sNo.toString(),
      customer.companyName,
      customer.endUserType,
      customer.headquartersAddress,
      customer.yearsOfExistence.toString(),
      customer.serviceArea
    ]

    const contactData = [
      customer.name,
      customer.decisionRole,
      customer.emailId,
      customer.website,
      customer.telephone
    ]

    if (proposition === 'standard') {
      return [...basicData, ...contactData]
    }

    if (proposition === 'advance') {
      return [
        ...basicData,
        ...contactData,
        customer.estimatedAnnualVolume.toString()
      ]
    }

    // Premium
    return [
      ...basicData,
      ...contactData,
      customer.typeOfProductRequired,
      customer.primaryUseCase,
      customer.estimatedAnnualVolume.toString(),
      customer.replacementCycle,
      customer.existingBrandsUsed,
      customer.certifications,
      customer.qualityPreference,
      customer.priceSensitivity,
      customer.sustainabilityPreference,
      customer.demandScore.toString(),
      customer.fitScore.toString(),
      customer.leadPotential
    ]
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-navy-dark p-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
              Customer Sales Analysis
            </h1>
            <p className="text-text-secondary-light dark:text-text-secondary-dark">
              U.S. Water Repair Products Market - Potential Customer Database
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportToCSV}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-lg"
          >
            <Download size={20} />
            Export CSV
          </motion.button>
        </div>

        {/* Proposition Tabs */}
        <div className="mb-8">
          <div className="flex gap-4 border-b-2 border-gray-200 dark:border-navy-light">
            <button
              onClick={() => setActiveProposition('standard')}
              className={`px-6 py-3 font-semibold transition-all ${
                activeProposition === 'standard'
                  ? 'text-electric-blue border-b-4 border-electric-blue -mb-0.5'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              Proposition 1 - Standard
            </button>
            <button
              onClick={() => setActiveProposition('advance')}
              className={`px-6 py-3 font-semibold transition-all ${
                activeProposition === 'advance'
                  ? 'text-electric-blue border-b-4 border-electric-blue -mb-0.5'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              Proposition 2 - Advance
            </button>
            <button
              onClick={() => setActiveProposition('premium')}
              className={`px-6 py-3 font-semibold transition-all ${
                activeProposition === 'premium'
                  ? 'text-electric-blue border-b-4 border-electric-blue -mb-0.5'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              Proposition 3 - Premium
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white dark:bg-navy-card rounded-xl shadow-xl overflow-hidden border-2 border-gray-200 dark:border-navy-light">
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Proposition 1 - Standard */}
              {activeProposition === 'standard' && (
                <>
                  <thead>
                    <tr className="bg-blue-900 text-white">
                      <th colSpan={11} className="py-4 px-6 text-center text-lg font-bold">
                        List of Potential Customers for Water Repair Products in U.S.
                      </th>
                    </tr>
                    <tr className="bg-purple-100 dark:bg-purple-900/30">
                      <th colSpan={6} className="py-3 px-4 text-center font-semibold border-r border-gray-300">
                        Basic Details
                      </th>
                      <th colSpan={5} className="py-3 px-4 text-center font-semibold bg-blue-100 dark:bg-blue-900/30">
                        Contact Details
                      </th>
                    </tr>
                    <tr className="bg-gray-100 dark:bg-navy-light">
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">S.No.</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Company Name</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">End User Type</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Headquarter's Address</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Years of Existence</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Service Area</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Name</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Decision Role</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Email ID</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Website</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold bg-blue-50 dark:bg-blue-900/20">Telephone</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerData.map((customer, idx) => (
                      <tr
                        key={customer.sNo}
                        className={`border-b border-gray-200 dark:border-navy-light hover:bg-gray-50 dark:hover:bg-navy-light/50 ${
                          idx % 2 === 0 ? 'bg-white dark:bg-navy-card' : 'bg-gray-50 dark:bg-navy-light/30'
                        }`}
                      >
                        <td className="py-3 px-4 text-sm border-r">{customer.sNo}</td>
                        <td className="py-3 px-4 text-sm border-r font-medium">{customer.companyName}</td>
                        <td className="py-3 px-4 text-sm border-r">{customer.endUserType}</td>
                        <td className="py-3 px-4 text-sm border-r">{customer.headquartersAddress}</td>
                        <td className="py-3 px-4 text-sm border-r text-center">{customer.yearsOfExistence}</td>
                        <td className="py-3 px-4 text-sm border-r">{customer.serviceArea}</td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.name}</td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.decisionRole}</td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">
                          <a href={`mailto:${customer.emailId}`} className="text-blue-600 hover:underline">{customer.emailId}</a>
                        </td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">
                          <a href={customer.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{customer.website}</a>
                        </td>
                        <td className="py-3 px-4 text-sm bg-blue-50/50 dark:bg-blue-900/10">{customer.telephone}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {/* Proposition 2 - Advance */}
              {activeProposition === 'advance' && (
                <>
                  <thead>
                    <tr className="bg-blue-900 text-white">
                      <th colSpan={12} className="py-4 px-6 text-center text-lg font-bold">
                        List of Potential Customers for Water Repair Products in U.S.
                      </th>
                    </tr>
                    <tr className="bg-purple-100 dark:bg-purple-900/30">
                      <th colSpan={6} className="py-3 px-4 text-center font-semibold border-r border-gray-300">
                        Basic Details
                      </th>
                      <th colSpan={5} className="py-3 px-4 text-center font-semibold border-r border-gray-300 bg-blue-100 dark:bg-blue-900/30">
                        Contact Details
                      </th>
                      <th colSpan={1} className="py-3 px-4 text-center font-semibold bg-purple-100 dark:bg-purple-900/30">
                        Estimated Annual Procurement Volume
                      </th>
                    </tr>
                    <tr className="bg-gray-100 dark:bg-navy-light">
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">S.No.</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Company Name</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">End User Type</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Headquarter's Address</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Years of Existence</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r">Service Area</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Name</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Decision Role</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Email ID</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Website</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Telephone</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold bg-purple-50 dark:bg-purple-900/20">Volume (units/year)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerData.map((customer, idx) => (
                      <tr
                        key={customer.sNo}
                        className={`border-b border-gray-200 dark:border-navy-light hover:bg-gray-50 dark:hover:bg-navy-light/50 ${
                          idx % 2 === 0 ? 'bg-white dark:bg-navy-card' : 'bg-gray-50 dark:bg-navy-light/30'
                        }`}
                      >
                        <td className="py-3 px-4 text-sm border-r">{customer.sNo}</td>
                        <td className="py-3 px-4 text-sm border-r font-medium">{customer.companyName}</td>
                        <td className="py-3 px-4 text-sm border-r">{customer.endUserType}</td>
                        <td className="py-3 px-4 text-sm border-r">{customer.headquartersAddress}</td>
                        <td className="py-3 px-4 text-sm border-r text-center">{customer.yearsOfExistence}</td>
                        <td className="py-3 px-4 text-sm border-r">{customer.serviceArea}</td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.name}</td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.decisionRole}</td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">
                          <a href={`mailto:${customer.emailId}`} className="text-blue-600 hover:underline">{customer.emailId}</a>
                        </td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">
                          <a href={customer.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{customer.website}</a>
                        </td>
                        <td className="py-3 px-4 text-sm border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.telephone}</td>
                        <td className="py-3 px-4 text-sm bg-purple-50/50 dark:bg-purple-900/10 text-center font-semibold">{customer.estimatedAnnualVolume.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {/* Proposition 3 - Premium */}
              {activeProposition === 'premium' && (
                <>
                  <thead>
                    <tr className="bg-blue-900 text-white">
                      <th colSpan={24} className="py-4 px-6 text-center text-lg font-bold">
                        List of Potential Customers for Water Repair Products in U.S.
                      </th>
                    </tr>
                    <tr className="bg-purple-100 dark:bg-purple-900/30">
                      <th colSpan={6} className="py-3 px-4 text-center text-xs font-semibold border-r border-gray-300">
                        Basic Details
                      </th>
                      <th colSpan={5} className="py-3 px-4 text-center text-xs font-semibold border-r border-gray-300 bg-blue-100 dark:bg-blue-900/30">
                        Contact Details
                      </th>
                      <th colSpan={5} className="py-3 px-4 text-center text-xs font-semibold border-r border-gray-300 bg-purple-100 dark:bg-purple-900/30">
                        Water Repair Requirement Profile
                      </th>
                      <th colSpan={4} className="py-3 px-4 text-center text-xs font-semibold border-r border-gray-300 bg-blue-100 dark:bg-blue-900/30">
                        Vendor Evaluation Factors
                      </th>
                      <th colSpan={4} className="py-3 px-4 text-center text-xs font-semibold bg-gray-100 dark:bg-gray-700">
                        Market Potential Scoring
                      </th>
                    </tr>
                    <tr className="bg-gray-100 dark:bg-navy-light">
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r">S.No.</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r">Company</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r">End User Type</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r">Address</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r">Years</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r">Service Area</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Name</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Role</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Email</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Website</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Phone</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-purple-50 dark:bg-purple-900/20">Product Type</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-purple-50 dark:bg-purple-900/20">Use Case</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-purple-50 dark:bg-purple-900/20">Volume</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-purple-50 dark:bg-purple-900/20">Cycle</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-purple-50 dark:bg-purple-900/20">Brands</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Certs</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Quality</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Price</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-blue-50 dark:bg-blue-900/20">Sustain</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-gray-50 dark:bg-gray-700">Demand</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-gray-50 dark:bg-gray-700">Fit</th>
                      <th className="py-2 px-3 text-left text-xs font-semibold border-r bg-gray-50 dark:bg-gray-700">Lead</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerData.map((customer, idx) => (
                      <tr
                        key={customer.sNo}
                        className={`border-b border-gray-200 dark:border-navy-light hover:bg-gray-50 dark:hover:bg-navy-light/50 ${
                          idx % 2 === 0 ? 'bg-white dark:bg-navy-card' : 'bg-gray-50 dark:bg-navy-light/30'
                        }`}
                      >
                        <td className="py-2 px-3 text-xs border-r">{customer.sNo}</td>
                        <td className="py-2 px-3 text-xs border-r font-medium">{customer.companyName}</td>
                        <td className="py-2 px-3 text-xs border-r">{customer.endUserType}</td>
                        <td className="py-2 px-3 text-xs border-r">{customer.headquartersAddress}</td>
                        <td className="py-2 px-3 text-xs border-r text-center">{customer.yearsOfExistence}</td>
                        <td className="py-2 px-3 text-xs border-r">{customer.serviceArea}</td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.name}</td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.decisionRole}</td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">
                          <a href={`mailto:${customer.emailId}`} className="text-blue-600 hover:underline">{customer.emailId}</a>
                        </td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">
                          <a href={customer.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{customer.website}</a>
                        </td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.telephone}</td>
                        <td className="py-2 px-3 text-xs border-r bg-purple-50/50 dark:bg-purple-900/10">{customer.typeOfProductRequired}</td>
                        <td className="py-2 px-3 text-xs border-r bg-purple-50/50 dark:bg-purple-900/10">{customer.primaryUseCase}</td>
                        <td className="py-2 px-3 text-xs border-r bg-purple-50/50 dark:bg-purple-900/10 text-center">{customer.estimatedAnnualVolume.toLocaleString()}</td>
                        <td className="py-2 px-3 text-xs border-r bg-purple-50/50 dark:bg-purple-900/10">{customer.replacementCycle}</td>
                        <td className="py-2 px-3 text-xs border-r bg-purple-50/50 dark:bg-purple-900/10">{customer.existingBrandsUsed}</td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.certifications}</td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.qualityPreference}</td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.priceSensitivity}</td>
                        <td className="py-2 px-3 text-xs border-r bg-blue-50/50 dark:bg-blue-900/10">{customer.sustainabilityPreference}</td>
                        <td className="py-2 px-3 text-xs border-r bg-gray-50 dark:bg-gray-700 text-center">{customer.demandScore}</td>
                        <td className="py-2 px-3 text-xs border-r bg-gray-50 dark:bg-gray-700 text-center">{customer.fitScore}</td>
                        <td className="py-2 px-3 text-xs bg-gray-50 dark:bg-gray-700">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            customer.leadPotential === 'Hot' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
                            customer.leadPotential === 'Warm' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                            'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                          }`}>
                            {customer.leadPotential}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
            </table>
          </div>
        </div>

        {/* Total Count */}
        <div className="mt-4 text-center text-text-secondary-light dark:text-text-secondary-dark">
          Showing {customerData.length} customers
        </div>
      </div>
    </div>
  )
}
