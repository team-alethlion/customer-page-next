module.exports = [
"[project]/src/utils/customerLogic.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "filterCustomers",
    ()=>filterCustomers,
    "sortCustomers",
    ()=>sortCustomers
]);
const filterCustomers = (customers, filters)=>{
    return customers.filter((customer)=>{
        const matchesSearch = !filters.search || customer.name.toLowerCase().includes(filters.search.toLowerCase()) || customer.email.toLowerCase().includes(filters.search.toLowerCase());
        const matchesOrg = !filters.organization || customer.organization.name === filters.organization;
        const matchesSource = !filters.source || customer.source === filters.source;
        const matchesTag = !filters.tag || customer.tags.includes(filters.tag);
        return matchesSearch && matchesOrg && matchesSource && matchesTag;
    });
};
const sortCustomers = (customers, field, order)=>{
    return [
        ...customers
    ].sort((a, b)=>{
        let result = 0;
        switch(field){
            case 'name':
                result = a.name.localeCompare(b.name);
                break;
            case 'email':
                result = a.email.localeCompare(b.email);
                break;
            case 'organization':
                result = a.organization.name.localeCompare(b.organization.name);
                break;
            case 'dateCreated':
                result = new Date(a.dateCreated).getTime() - new Date(b.dateCreated).getTime();
                break;
        }
        return order === 'asc' ? result : -result;
    });
};
}),
"[project]/src/data/customers.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INITIAL_CUSTOMERS",
    ()=>INITIAL_CUSTOMERS
]);
const INITIAL_CUSTOMERS = [
    {
        id: '1',
        name: 'Santi Cazorla',
        email: 'hello@santi.com',
        secondaryEmail: 'ask.me@santi.com',
        avatar: 'https://i.pravatar.cc/150?u=1',
        phone: '(209) 555-0104',
        dateCreated: 'Nov 11, 2023',
        organization: {
            name: 'Microsoft',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
        },
        tags: [
            'Slow response'
        ],
        latestUpdate: '5 days ago',
        source: 'Contact us form',
        location: 'United Kingdom, Europe',
        timezone: 'UTC+07:00',
        language: 'English, Italian',
        assignee: 'Fikri Studio',
        totalTickets: 16,
        overdueTickets: 4,
        avgResponseTime: '25:00',
        totalResponseTime: '1:32:08',
        tickets: [
            {
                id: 'TC-196',
                title: 'Defective Item Received',
                type: 'Question',
                priority: 'Medium',
                assignedTo: 'Bagus Fikri',
                requestDate: '01/08/2023, 09:00AM',
                status: 'Open'
            }
        ],
        activities: [
            {
                id: 'a1',
                type: 'added_contact',
                description: 'Santi Cazorla was added to contacts',
                timestamp: '11:12 AM - May 17, 2023',
                user: 'System'
            }
        ]
    },
    {
        id: '2',
        name: 'Fast Respone',
        email: 'guyhawkins@mail.com',
        avatar: 'https://i.pravatar.cc/150?u=2',
        phone: '(916) 390-7143',
        dateCreated: 'Nov 07, 2023',
        organization: {
            name: 'Meta Platform',
            logo: ''
        },
        tags: [
            'No response'
        ],
        latestUpdate: '5 days ago',
        source: 'Email',
        location: 'USA',
        timezone: 'UTC-05:00',
        language: 'English',
        assignee: 'Fikri Studio',
        totalTickets: 2,
        overdueTickets: 0,
        avgResponseTime: '05:00',
        totalResponseTime: '00:15:00',
        tickets: [],
        activities: []
    },
    {
        id: '3',
        name: 'Arlene McCoy',
        email: 'arlenemccoy@mail.com',
        avatar: 'https://i.pravatar.cc/150?u=3',
        phone: '(234) 048-2260',
        dateCreated: 'Nov 06, 2023',
        organization: {
            name: 'MAC Tools',
            logo: ''
        },
        tags: [
            'Fast Response'
        ],
        latestUpdate: '5 days ago',
        source: 'Phone',
        location: 'Canada',
        timezone: 'UTC-04:00',
        language: 'English, French',
        assignee: 'Bagus Fikri',
        totalTickets: 5,
        overdueTickets: 1,
        avgResponseTime: '12:00',
        totalResponseTime: '1:00:00',
        tickets: [],
        activities: []
    },
    {
        id: '4',
        name: 'Darlene Robertson',
        email: 'darlenero...n@mail.com',
        avatar: 'https://i.pravatar.cc/150?u=4',
        phone: '(279) 485-4275',
        dateCreated: 'Nov 04, 2023',
        organization: {
            name: 'Daemon',
            logo: ''
        },
        tags: [
            'No response'
        ],
        latestUpdate: '5 days ago',
        source: 'Twitter',
        location: 'Germany',
        timezone: 'UTC+01:00',
        language: 'German, English',
        assignee: 'Fikri Studio',
        totalTickets: 1,
        overdueTickets: 0,
        avgResponseTime: '45:00',
        totalResponseTime: '00:45:00',
        tickets: [],
        activities: []
    }
];
}),
"[project]/src/services/customerService.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "customerService",
    ()=>customerService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$customerLogic$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/customerLogic.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$customers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/customers.ts [app-rsc] (ecmascript)");
;
;
class CustomerService {
    customers = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$customers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INITIAL_CUSTOMERS"]
    ];
    async getCustomers(filters, sort) {
        let result = [
            ...this.customers
        ];
        if (filters) {
            result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$customerLogic$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["filterCustomers"])(result, filters);
        }
        if (sort) {
            result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$customerLogic$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sortCustomers"])(result, sort.field, sort.order);
        }
        return result;
    }
    async getCustomerById(id) {
        return this.customers.find((c)=>c.id === id);
    }
    async addCustomer(customer) {
        this.customers = [
            customer,
            ...this.customers
        ];
        return customer;
    }
    async updateCustomer(id, updates) {
        const index = this.customers.findIndex((c)=>c.id === id);
        if (index !== -1) {
            this.customers[index] = {
                ...this.customers[index],
                ...updates
            };
            return this.customers[index];
        }
        return undefined;
    }
    async addTicket(customerId, ticketData) {
        const index = this.customers.findIndex((c)=>c.id === customerId);
        if (index !== -1) {
            const customer = this.customers[index];
            const newTicket = {
                id: `TC-${Math.floor(100 + Math.random() * 900)}`,
                requestDate: new Date().toLocaleDateString('en-US', {
                    month: '2-digit',
                    day: '2-digit',
                    year: 'numeric'
                }) + ', ' + new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                description: '',
                ...ticketData
            };
            const updatedCustomer = {
                ...customer,
                tickets: [
                    newTicket,
                    ...customer.tickets
                ],
                totalTickets: customer.totalTickets + 1,
                // Increment overdue if priority is high as a simulation logic
                overdueTickets: ticketData.priority === 'High' ? customer.overdueTickets + 1 : customer.overdueTickets
            };
            this.customers[index] = updatedCustomer;
            return updatedCustomer;
        }
        return undefined;
    }
    async updateTicket(customerId, ticketId, updates) {
        const customerIndex = this.customers.findIndex((c)=>c.id === customerId);
        if (customerIndex !== -1) {
            const customer = this.customers[customerIndex];
            const ticketIndex = customer.tickets.findIndex((t)=>t.id === ticketId);
            if (ticketIndex !== -1) {
                const oldTicket = customer.tickets[ticketIndex];
                const timestamp = new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: '2-digit',
                    year: 'numeric'
                }) + ', ' + new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
                // Generate Activity Description based on what changed
                const changes = [];
                if (updates.status && updates.status !== oldTicket.status) changes.push(`status to '${updates.status}'`);
                if (updates.priority && updates.priority !== oldTicket.priority) changes.push(`priority to '${updates.priority}'`);
                if (updates.assignedTo && updates.assignedTo !== oldTicket.assignedTo) changes.push(`assignee to '${updates.assignedTo}'`);
                if (updates.type && updates.type !== oldTicket.type) changes.push(`type to '${updates.type}'`);
                if (updates.description !== undefined && updates.description !== oldTicket.description) changes.push(`description`);
                let newActivities = [
                    ...customer.activities
                ];
                if (changes.length > 0) {
                    const activity = {
                        id: Math.random().toString(36).substr(2, 9),
                        type: 'ticket_update',
                        description: `Ticket #${ticketId} updated: changed ${changes.join(', ')}`,
                        timestamp: timestamp,
                        user: 'Agent' // In a real app, this would be the logged-in user
                    };
                    newActivities = [
                        activity,
                        ...newActivities
                    ];
                }
                const updatedTickets = [
                    ...customer.tickets
                ];
                updatedTickets[ticketIndex] = {
                    ...oldTicket,
                    ...updates,
                    lastUpdated: timestamp
                };
                const updatedCustomer = {
                    ...customer,
                    tickets: updatedTickets,
                    activities: newActivities,
                    latestUpdate: 'Just now'
                };
                this.customers[customerIndex] = updatedCustomer;
                return updatedCustomer;
            }
        }
        return undefined;
    }
    async deleteCustomers(ids) {
        this.customers = this.customers.filter((c)=>!ids.includes(c.id));
    }
    async bulkUpdateCustomers(ids, updates) {
        this.customers = this.customers.map((customer)=>{
            if (ids.includes(customer.id)) {
                return {
                    ...customer,
                    ...updates
                };
            }
            return customer;
        });
    }
    getUniqueOrganizations() {
        return Array.from(new Set(this.customers.map((c)=>c.organization.name))).sort();
    }
    getUniqueSources() {
        return Array.from(new Set(this.customers.map((c)=>c.source))).sort();
    }
    getTotalCount() {
        return this.customers.length;
    }
    getOrganizationSummaries() {
        const orgMap = new Map();
        this.customers.forEach((customer)=>{
            const orgName = customer.organization.name;
            if (!orgMap.has(orgName)) {
                orgMap.set(orgName, {
                    name: orgName,
                    customerCount: 0,
                    totalTickets: 0,
                    overdueTickets: 0,
                    customers: []
                });
            }
            const summary = orgMap.get(orgName);
            summary.customerCount++;
            summary.totalTickets += customer.totalTickets;
            summary.overdueTickets += customer.overdueTickets;
            summary.customers.push(customer);
        });
        return Array.from(orgMap.values()).sort((a, b)=>b.customerCount - a.customerCount);
    }
}
const customerService = new CustomerService();
}),
"[project]/src/actions/customer.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"000fe55adf965c9e39565a90893ea659ad715492b8":"getMetadataAction","0027215df12d911b19e2fd82f0cf49d4b592f7eb52":"fetchOrganizationSummariesAction","40c66299b590d74f6ba35ea66bd2b20eb6447ec0d3":"fetchCustomerByIdAction","40d4207df164a80616cc3fd25171937f7bdbf64376":"deleteCustomersAction","40fa61726581c35267dab5a0997430c85d8b273184":"createCustomerAction","608803a100d37bd17a86885cb480b60eba79c70549":"addTicketAction","60b299685a3d00720d9ffb2391983321beb486c656":"updateCustomerAction","60d43fd19848622b2f488eff7d6e95d215e8426cdb":"bulkUpdateCustomersAction","7021631e00e0146b546d8611f73edf19c1df0fc19c":"updateTicketAction","70aba1ebe87969c5a8a4adac13ef5da32deef5853a":"fetchCustomersAction"},"",""] */ __turbopack_context__.s([
    "addTicketAction",
    ()=>addTicketAction,
    "bulkUpdateCustomersAction",
    ()=>bulkUpdateCustomersAction,
    "createCustomerAction",
    ()=>createCustomerAction,
    "deleteCustomersAction",
    ()=>deleteCustomersAction,
    "fetchCustomerByIdAction",
    ()=>fetchCustomerByIdAction,
    "fetchCustomersAction",
    ()=>fetchCustomersAction,
    "fetchOrganizationSummariesAction",
    ()=>fetchOrganizationSummariesAction,
    "getMetadataAction",
    ()=>getMetadataAction,
    "updateCustomerAction",
    ()=>updateCustomerAction,
    "updateTicketAction",
    ()=>updateTicketAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/customerService.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
const fetchCustomersAction = async (filters, sortField, sortOrder)=>{
    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].getCustomers(filters, {
        field: sortField,
        order: sortOrder
    });
};
const fetchCustomerByIdAction = async (id)=>{
    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].getCustomerById(id);
};
const createCustomerAction = async (newCustomerData)=>{
    const newCustomer = {
        id: Math.random().toString(36).substr(2, 9),
        name: newCustomerData.name || 'Unknown',
        email: newCustomerData.email || 'no-email@example.com',
        phone: newCustomerData.phone || '',
        organization: newCustomerData.organization || {
            name: 'Unknown',
            logo: ''
        },
        avatar: `https://i.pravatar.cc/150?u=${Math.random()}`,
        dateCreated: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric'
        }),
        tags: [
            'New'
        ],
        latestUpdate: 'Just now',
        source: 'Manual Entry',
        location: 'Unknown',
        timezone: 'UTC',
        language: 'English',
        assignee: 'Unassigned',
        totalTickets: 0,
        overdueTickets: 0,
        avgResponseTime: '-',
        totalResponseTime: '-',
        tickets: [],
        activities: [],
        description: ''
    };
    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].addCustomer(newCustomer);
};
const updateCustomerAction = async (id, updates)=>{
    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].updateCustomer(id, updates);
};
const addTicketAction = async (customerId, ticketData)=>{
    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].addTicket(customerId, ticketData);
};
const updateTicketAction = async (customerId, ticketId, updates)=>{
    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].updateTicket(customerId, ticketId, updates);
};
const deleteCustomersAction = async (ids)=>{
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].deleteCustomers(ids);
};
const bulkUpdateCustomersAction = async (ids, updates)=>{
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].bulkUpdateCustomers(ids, updates);
};
const fetchOrganizationSummariesAction = async ()=>{
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].getOrganizationSummaries();
};
const getMetadataAction = async ()=>{
    return {
        organizations: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].getUniqueOrganizations(),
        sources: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].getUniqueSources(),
        totalCount: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$customerService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerService"].getTotalCount()
    };
};
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    fetchCustomersAction,
    fetchCustomerByIdAction,
    createCustomerAction,
    updateCustomerAction,
    addTicketAction,
    updateTicketAction,
    deleteCustomersAction,
    bulkUpdateCustomersAction,
    fetchOrganizationSummariesAction,
    getMetadataAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(fetchCustomersAction, "70aba1ebe87969c5a8a4adac13ef5da32deef5853a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(fetchCustomerByIdAction, "40c66299b590d74f6ba35ea66bd2b20eb6447ec0d3", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createCustomerAction, "40fa61726581c35267dab5a0997430c85d8b273184", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateCustomerAction, "60b299685a3d00720d9ffb2391983321beb486c656", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addTicketAction, "608803a100d37bd17a86885cb480b60eba79c70549", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateTicketAction, "7021631e00e0146b546d8611f73edf19c1df0fc19c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteCustomersAction, "40d4207df164a80616cc3fd25171937f7bdbf64376", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bulkUpdateCustomersAction, "60d43fd19848622b2f488eff7d6e95d215e8426cdb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(fetchOrganizationSummariesAction, "0027215df12d911b19e2fd82f0cf49d4b592f7eb52", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMetadataAction, "000fe55adf965c9e39565a90893ea659ad715492b8", null);
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/actions/customer.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/customer.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/actions/customer.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "000fe55adf965c9e39565a90893ea659ad715492b8",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMetadataAction"],
    "0027215df12d911b19e2fd82f0cf49d4b592f7eb52",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchOrganizationSummariesAction"],
    "40c66299b590d74f6ba35ea66bd2b20eb6447ec0d3",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchCustomerByIdAction"],
    "40d4207df164a80616cc3fd25171937f7bdbf64376",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteCustomersAction"],
    "40fa61726581c35267dab5a0997430c85d8b273184",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createCustomerAction"],
    "608803a100d37bd17a86885cb480b60eba79c70549",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addTicketAction"],
    "60b299685a3d00720d9ffb2391983321beb486c656",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateCustomerAction"],
    "60d43fd19848622b2f488eff7d6e95d215e8426cdb",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["bulkUpdateCustomersAction"],
    "7021631e00e0146b546d8611f73edf19c1df0fc19c",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateTicketAction"],
    "70aba1ebe87969c5a8a4adac13ef5da32deef5853a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchCustomersAction"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => "[project]/src/actions/customer.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$customer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/customer.ts [app-rsc] (ecmascript)");
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/* eslint-disable import/no-extraneous-dependencies */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "registerServerReference", {
    enumerable: true,
    get: function() {
        return _server.registerServerReference;
    }
});
const _server = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)"); //# sourceMappingURL=server-reference.js.map
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This function ensures that all the exported values are valid server actions,
// during the runtime. By definition all actions are required to be async
// functions, but here we can only check that they are functions.
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ensureServerEntryExports", {
    enumerable: true,
    get: function() {
        return ensureServerEntryExports;
    }
});
function ensureServerEntryExports(actions) {
    for(let i = 0; i < actions.length; i++){
        const action = actions[i];
        if (typeof action !== 'function') {
            throw Object.defineProperty(new Error(`A "use server" file can only export async functions, found ${typeof action}.\nRead more: https://nextjs.org/docs/messages/invalid-use-server-value`), "__NEXT_ERROR_CODE", {
                value: "E352",
                enumerable: false,
                configurable: true
            });
        }
    }
} //# sourceMappingURL=action-validate.js.map
}),
];

//# sourceMappingURL=_87dcf91e._.js.map