import template from './sw-order-list.html.twig';
import INVOICE_DOCUMENT_TYPES from '../../../../constant/invoice-document-types';

const { Criteria } = Shopware.Data;

const FILTER_NAME = 'act-order-invoice-number-filter';

Shopware.Component.override('sw-order-list', {
    template,

    computed: {
        orderCriteria() {
            const criteria = this.$super('orderCriteria');

            // `documentType` is deprecated since 6.7.14 (use `typeName` once the floor allows it).
            criteria.addAssociation('documents.documentType');
            criteria.getAssociation('documents').addSorting(Criteria.sort('createdAt'));

            return criteria;
        },

        listFilterOptions() {
            return {
                ...this.$super('listFilterOptions'),
                [FILTER_NAME]: {
                    // A `property` is mandatory: without it filterFactory dies on
                    // undefined.split and the whole sidebar stays empty.
                    property: 'id',
                    type: FILTER_NAME,
                    label: this.$t('act-order-invoice-number-filter.filter.label'),
                    placeholder: this.$t('act-order-invoice-number-filter.filter.placeholder'),
                },
            };
        },
    },

    methods: {
        createdComponent() {
            this.$super('createdComponent');
            this.defaultFilters.push(FILTER_NAME);
        },

        getOrderColumns() {
            return [
                ...this.$super('getOrderColumns'),
                {
                    property: 'actInvoiceNumbers',
                    label: 'act-order-invoice-number-filter.column.label',
                    allowResize: true,
                    sortable: false,
                },
            ];
        },

        getActInvoiceNumbers(order) {
            return (order.documents ?? [])
                .filter((document) => INVOICE_DOCUMENT_TYPES.includes(document.documentType?.technicalName))
                .map((document) => document.documentNumber)
                .filter((number) => !!number)
                .join(', ');
        },
    },
});
